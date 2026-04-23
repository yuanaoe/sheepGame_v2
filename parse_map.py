"""解析 羊了个羊 .map 二进制 (server-generated).

文件格式:
  [0..5]    ".map\\n"
  [5..21]   16 字节 (可能: md5/checksum + version + length)
  [21..]    protobuf GameMap message:
              field 1 int32  widthNum
              field 2 int32  heightNum
              field 3 int32  levelKey
              field 4 map<string,int32>  blockTypeData   (blockId -> tripletCount)
              field 5 map<string,NodeList>  levelData      (layerId -> list of Node)
              field 6 GoldBlockData  goldBlockData
              field 7 map<string,int32>  blockTypeCfg
              field 8 int32  cdNum
  Node:
              field 1 string id
              field 2 int32  type
              field 3 int32  rolNum    (col)
              field 4 int32  rowNum
              field 5 int32  layerNum
              field 6 int32  moldType
              field 7 int32  metaType
              field 8 int32  metaData
"""
from __future__ import annotations
import sys
from pathlib import Path


def read_varint(data: bytes, pos: int) -> tuple[int, int]:
    """protobuf varint decode. returns (value, new_pos)."""
    v = 0; shift = 0
    while True:
        b = data[pos]; pos += 1
        v |= (b & 0x7f) << shift
        if not (b & 0x80):
            return v, pos
        shift += 7


def parse_message(data: bytes, end: int, pos: int = 0, depth: int = 0):
    """Parse a protobuf message, returning dict of {field_num: [values]}."""
    out = {}
    while pos < end:
        tag, pos = read_varint(data, pos)
        field = tag >> 3
        wire = tag & 0x7
        if wire == 0:  # varint
            v, pos = read_varint(data, pos)
            out.setdefault(field, []).append(v)
        elif wire == 1:  # 64-bit
            v = data[pos:pos + 8]; pos += 8
            out.setdefault(field, []).append(v)
        elif wire == 2:  # length-delimited
            length, pos = read_varint(data, pos)
            chunk = data[pos:pos + length]
            pos += length
            out.setdefault(field, []).append(chunk)
        elif wire == 5:  # 32-bit
            v = data[pos:pos + 4]; pos += 4
            out.setdefault(field, []).append(v)
        else:
            raise ValueError(f"unknown wire {wire} at pos {pos}")
    return out


def parse_node(chunk: bytes) -> dict:
    fields = parse_message(chunk, len(chunk))
    return {
        'id':       fields.get(1, [b''])[0].decode('utf8', errors='replace'),
        'type':     fields.get(2, [0])[0],
        'rolNum':   fields.get(3, [0])[0],  # col
        'rowNum':   fields.get(4, [0])[0],
        'layerNum': fields.get(5, [0])[0],
        'moldType': fields.get(6, [0])[0],
        'metaType': fields.get(7, [0])[0],
        'metaData': fields.get(8, [0])[0],
    }


def parse_map_entry(chunk: bytes) -> tuple:
    """protobuf map entry = message {key=1, value=2}."""
    f = parse_message(chunk, len(chunk))
    k = f.get(1, [b''])[0]
    v = f.get(2, [0])[0]
    if isinstance(k, bytes):
        try:
            k = k.decode('utf8')
        except Exception:
            pass
    return k, v


def parse_gamemap(data: bytes) -> dict:
    # Strip 21-byte header
    body = data[21:] if data[:4] == b'.map' else data
    fields = parse_message(body, len(body))

    out = {
        'widthNum':   fields.get(1, [0])[0],
        'heightNum':  fields.get(2, [0])[0],
        'levelKey':   fields.get(3, [0])[0],
        'cdNum':      fields.get(8, [0])[0],
    }

    # field 4: blockTypeData (map<string, int32>)
    btd = {}
    for chunk in fields.get(4, []):
        k, v = parse_map_entry(chunk)
        btd[k] = v
    out['blockTypeData'] = btd

    # field 5: levelData (map<string, NodeList>)
    ld = {}
    for chunk in fields.get(5, []):
        k_chunk = parse_message(chunk, len(chunk))
        layer_id = k_chunk.get(1, [b''])[0]
        if isinstance(layer_id, bytes):
            layer_id = layer_id.decode('utf8')
        nl_chunk = k_chunk.get(2, [b''])[0]
        # NodeList has field 1 = repeated Node
        nl_fields = parse_message(nl_chunk, len(nl_chunk))
        nodes = [parse_node(n) for n in nl_fields.get(1, [])]
        ld[layer_id] = nodes
    out['levelData'] = ld

    # field 6: goldBlockData (optional)
    gbd = fields.get(6, [None])[0]
    if gbd:
        gbd_fields = parse_message(gbd, len(gbd))
        out['goldBlockData'] = {
            'collectCount': gbd_fields.get(1, [0])[0],
            'blockList': [parse_message(b, len(b)) for b in gbd_fields.get(2, [])],
        }

    # field 7: blockTypeCfg
    btc = {}
    for chunk in fields.get(7, []):
        k, v = parse_map_entry(chunk)
        btc[k] = v
    out['blockTypeCfg'] = btc
    return out


def pretty_print(gm: dict) -> None:
    print(f"widthNum  = {gm['widthNum']}")
    print(f"heightNum = {gm['heightNum']}")
    print(f"levelKey  = {gm['levelKey']}")
    print(f"cdNum     = {gm['cdNum']}")
    print(f"\nblockTypeData (blockId -> tripletCount):")
    for k, v in sorted(gm['blockTypeData'].items(), key=lambda x: int(x[0]) if str(x[0]).isdigit() else 0):
        print(f"  block_{k}: {v}  triplets (= {3*v} tiles)")
    total = sum(3 * v for v in gm['blockTypeData'].values())
    print(f"  TOTAL tiles: {total}")

    print(f"\nblockTypeCfg:")
    for k, v in gm['blockTypeCfg'].items():
        print(f"  {k} = {v}")

    print(f"\nlevelData (layer -> node list):")
    for layer, nodes in sorted(gm['levelData'].items(), key=lambda x: int(x[0]) if str(x[0]).isdigit() else 0):
        print(f"  layer {layer}: {len(nodes)} nodes")
        for n in nodes[:3]:
            print(f"    {n}")
        if len(nodes) > 3:
            print(f"    ... +{len(nodes)-3} more")

    if 'goldBlockData' in gm:
        print(f"\ngoldBlockData: {gm['goldBlockData']}")


if __name__ == "__main__":
    path = sys.argv[1] if len(sys.argv) > 1 else (
        r"C:\Users\metis\AppData\Roaming\Tencent\xwechat\radium\users"
        r"\989c1b33f78fff107b71e05aa826fd1c\applet\local\wx141bfb9b73c970a9"
        r"\temp\19db557adf7_788"
    )
    data = Path(path).read_bytes()
    print(f"path: {path}")
    print(f"size: {len(data)}")
    print(f"header [0:21]: {data[:21]!r}")
    print(f"body starts with: {data[21:41].hex()}\n")
    gm = parse_gamemap(data)
    pretty_print(gm)
