/* eslint-disable @typescript-eslint/no-empty-interface */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace proto_game_map. */
export namespace proto_game_map {

    /** Properties of a GameMapV1. */
    interface IGameMapV1 {

        /** GameMapV1 mapId */
        mapId?: (number|null);

        /** GameMapV1 md5 */
        md5?: (string|null);

        /** GameMapV1 data */
        data?: (string|null);
    }

    /** Represents a GameMapV1. */
    class GameMapV1 implements IGameMapV1 {

        /**
         * Constructs a new GameMapV1.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IGameMapV1);

        /** GameMapV1 mapId. */
        public mapId: number;

        /** GameMapV1 md5. */
        public md5: string;

        /** GameMapV1 data. */
        public data: string;

        /**
         * Creates a new GameMapV1 instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameMapV1 instance
         */
        public static create(properties?: proto_game_map.IGameMapV1): proto_game_map.GameMapV1;

        /**
         * Encodes the specified GameMapV1 message. Does not implicitly {@link proto_game_map.GameMapV1.verify|verify} messages.
         * @param m GameMapV1 message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IGameMapV1, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameMapV1 message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameMapV1
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.GameMapV1;

        /**
         * Gets the default type url for GameMapV1
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a Node. */
    interface INode {

        /** Node id */
        id?: (string|null);

        /** Node type */
        type?: (number|null);

        /** Node rolNum */
        rolNum?: (number|null);

        /** Node rowNum */
        rowNum?: (number|null);

        /** Node layerNum */
        layerNum?: (number|null);

        /** Node moldType */
        moldType?: (number|null);

        /** Node metaType */
        metaType?: (number|null);

        /** Node metaData */
        metaData?: (number|null);
    }

    /** Represents a Node. */
    class Node implements INode {

        /**
         * Constructs a new Node.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.INode);

        /** Node id. */
        public id: string;

        /** Node type. */
        public type: number;

        /** Node rolNum. */
        public rolNum: number;

        /** Node rowNum. */
        public rowNum: number;

        /** Node layerNum. */
        public layerNum: number;

        /** Node moldType. */
        public moldType: number;

        /** Node metaType. */
        public metaType: number;

        /** Node metaData. */
        public metaData: number;

        /**
         * Creates a new Node instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Node instance
         */
        public static create(properties?: proto_game_map.INode): proto_game_map.Node;

        /**
         * Encodes the specified Node message. Does not implicitly {@link proto_game_map.Node.verify|verify} messages.
         * @param m Node message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.INode, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Node message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Node
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.Node;

        /**
         * Gets the default type url for Node
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a NodeList. */
    interface INodeList {

        /** NodeList list */
        list?: (proto_game_map.INode[]|null);
    }

    /** Represents a NodeList. */
    class NodeList implements INodeList {

        /**
         * Constructs a new NodeList.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.INodeList);

        /** NodeList list. */
        public list: proto_game_map.INode[];

        /**
         * Creates a new NodeList instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NodeList instance
         */
        public static create(properties?: proto_game_map.INodeList): proto_game_map.NodeList;

        /**
         * Encodes the specified NodeList message. Does not implicitly {@link proto_game_map.NodeList.verify|verify} messages.
         * @param m NodeList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.INodeList, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NodeList message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns NodeList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.NodeList;

        /**
         * Gets the default type url for NodeList
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GameMap. */
    interface IGameMap {

        /** GameMap widthNum */
        widthNum?: (number|null);

        /** GameMap heightNum */
        heightNum?: (number|null);

        /** GameMap levelKey */
        levelKey?: (number|null);

        /** GameMap blockTypeData */
        blockTypeData?: ({ [k: string]: number }|null);

        /** GameMap levelData */
        levelData?: ({ [k: string]: proto_game_map.INodeList }|null);

        /** GameMap goldBlockData */
        goldBlockData?: (proto_game_map.IGoldBlockData|null);

        /** GameMap blockTypeCfg */
        blockTypeCfg?: ({ [k: string]: number }|null);

        /** GameMap cdNum */
        cdNum?: (number|null);
    }

    /** Represents a GameMap. */
    class GameMap implements IGameMap {

        /**
         * Constructs a new GameMap.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IGameMap);

        /** GameMap widthNum. */
        public widthNum: number;

        /** GameMap heightNum. */
        public heightNum: number;

        /** GameMap levelKey. */
        public levelKey: number;

        /** GameMap blockTypeData. */
        public blockTypeData: { [k: string]: number };

        /** GameMap levelData. */
        public levelData: { [k: string]: proto_game_map.INodeList };

        /** GameMap goldBlockData. */
        public goldBlockData?: (proto_game_map.IGoldBlockData|null);

        /** GameMap blockTypeCfg. */
        public blockTypeCfg: { [k: string]: number };

        /** GameMap cdNum. */
        public cdNum: number;

        /**
         * Creates a new GameMap instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GameMap instance
         */
        public static create(properties?: proto_game_map.IGameMap): proto_game_map.GameMap;

        /**
         * Encodes the specified GameMap message. Does not implicitly {@link proto_game_map.GameMap.verify|verify} messages.
         * @param m GameMap message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IGameMap, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameMap message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameMap
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.GameMap;

        /**
         * Gets the default type url for GameMap
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GoldBlockData. */
    interface IGoldBlockData {

        /** GoldBlockData collectCount */
        collectCount?: (number|null);

        /** GoldBlockData blockList */
        blockList?: (proto_game_map.IGoldBlock[]|null);
    }

    /** Represents a GoldBlockData. */
    class GoldBlockData implements IGoldBlockData {

        /**
         * Constructs a new GoldBlockData.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IGoldBlockData);

        /** GoldBlockData collectCount. */
        public collectCount: number;

        /** GoldBlockData blockList. */
        public blockList: proto_game_map.IGoldBlock[];

        /**
         * Creates a new GoldBlockData instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GoldBlockData instance
         */
        public static create(properties?: proto_game_map.IGoldBlockData): proto_game_map.GoldBlockData;

        /**
         * Encodes the specified GoldBlockData message. Does not implicitly {@link proto_game_map.GoldBlockData.verify|verify} messages.
         * @param m GoldBlockData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IGoldBlockData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GoldBlockData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GoldBlockData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.GoldBlockData;

        /**
         * Gets the default type url for GoldBlockData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GoldBlock. */
    interface IGoldBlock {

        /** GoldBlock val */
        val?: (number|null);

        /** GoldBlock count */
        count?: (number|null);
    }

    /** Represents a GoldBlock. */
    class GoldBlock implements IGoldBlock {

        /**
         * Constructs a new GoldBlock.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IGoldBlock);

        /** GoldBlock val. */
        public val: number;

        /** GoldBlock count. */
        public count: number;

        /**
         * Creates a new GoldBlock instance using the specified properties.
         * @param [properties] Properties to set
         * @returns GoldBlock instance
         */
        public static create(properties?: proto_game_map.IGoldBlock): proto_game_map.GoldBlock;

        /**
         * Encodes the specified GoldBlock message. Does not implicitly {@link proto_game_map.GoldBlock.verify|verify} messages.
         * @param m GoldBlock message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IGoldBlock, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GoldBlock message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GoldBlock
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.GoldBlock;

        /**
         * Gets the default type url for GoldBlock
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a StackCardGameMap. */
    interface IStackCardGameMap {

        /** StackCardGameMap widthNum */
        widthNum?: (number|null);

        /** StackCardGameMap heightNum */
        heightNum?: (number|null);

        /** StackCardGameMap levelKey */
        levelKey?: (number|null);

        /** StackCardGameMap blockTypeData */
        blockTypeData?: ({ [k: string]: number }|null);

        /** StackCardGameMap levelData */
        levelData?: ({ [k: string]: proto_game_map.INodeList }|null);

        /** StackCardGameMap goldBlockData */
        goldBlockData?: (proto_game_map.IGoldBlockData|null);

        /** StackCardGameMap difficultyConf */
        difficultyConf?: (proto_game_map.IDifficultyConf[]|null);
    }

    /** Represents a StackCardGameMap. */
    class StackCardGameMap implements IStackCardGameMap {

        /**
         * Constructs a new StackCardGameMap.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IStackCardGameMap);

        /** StackCardGameMap widthNum. */
        public widthNum: number;

        /** StackCardGameMap heightNum. */
        public heightNum: number;

        /** StackCardGameMap levelKey. */
        public levelKey: number;

        /** StackCardGameMap blockTypeData. */
        public blockTypeData: { [k: string]: number };

        /** StackCardGameMap levelData. */
        public levelData: { [k: string]: proto_game_map.INodeList };

        /** StackCardGameMap goldBlockData. */
        public goldBlockData?: (proto_game_map.IGoldBlockData|null);

        /** StackCardGameMap difficultyConf. */
        public difficultyConf: proto_game_map.IDifficultyConf[];

        /**
         * Creates a new StackCardGameMap instance using the specified properties.
         * @param [properties] Properties to set
         * @returns StackCardGameMap instance
         */
        public static create(properties?: proto_game_map.IStackCardGameMap): proto_game_map.StackCardGameMap;

        /**
         * Encodes the specified StackCardGameMap message. Does not implicitly {@link proto_game_map.StackCardGameMap.verify|verify} messages.
         * @param m StackCardGameMap message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IStackCardGameMap, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a StackCardGameMap message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns StackCardGameMap
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.StackCardGameMap;

        /**
         * Gets the default type url for StackCardGameMap
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a DifficultyConf. */
    interface IDifficultyConf {

        /** DifficultyConf id */
        id?: (number|null);

        /** DifficultyConf blockCount */
        blockCount?: (number|null);

        /** DifficultyConf colorList */
        colorList?: (number[]|null);

        /** DifficultyConf cardList */
        cardList?: (number[]|null);

        /** DifficultyConf passWeight */
        passWeight?: (number[]|null);
    }

    /** Represents a DifficultyConf. */
    class DifficultyConf implements IDifficultyConf {

        /**
         * Constructs a new DifficultyConf.
         * @param [p] Properties to set
         */
        constructor(p?: proto_game_map.IDifficultyConf);

        /** DifficultyConf id. */
        public id: number;

        /** DifficultyConf blockCount. */
        public blockCount: number;

        /** DifficultyConf colorList. */
        public colorList: number[];

        /** DifficultyConf cardList. */
        public cardList: number[];

        /** DifficultyConf passWeight. */
        public passWeight: number[];

        /**
         * Creates a new DifficultyConf instance using the specified properties.
         * @param [properties] Properties to set
         * @returns DifficultyConf instance
         */
        public static create(properties?: proto_game_map.IDifficultyConf): proto_game_map.DifficultyConf;

        /**
         * Encodes the specified DifficultyConf message. Does not implicitly {@link proto_game_map.DifficultyConf.verify|verify} messages.
         * @param m DifficultyConf message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: proto_game_map.IDifficultyConf, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a DifficultyConf message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns DifficultyConf
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): proto_game_map.DifficultyConf;

        /**
         * Gets the default type url for DifficultyConf
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }
}
