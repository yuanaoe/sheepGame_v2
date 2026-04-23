/* eslint-disable @typescript-eslint/no-empty-interface */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace pbmsg. */
export namespace pbmsg {

    /** Properties of a HeartBeatReqInfo. */
    interface IHeartBeatReqInfo {

        /** HeartBeatReqInfo clientTime */
        clientTime?: (number|null);
    }

    /** Represents a HeartBeatReqInfo. */
    class HeartBeatReqInfo implements IHeartBeatReqInfo {

        /**
         * Constructs a new HeartBeatReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IHeartBeatReqInfo);

        /** HeartBeatReqInfo clientTime. */
        public clientTime: number;

        /**
         * Encodes the specified HeartBeatReqInfo message. Does not implicitly {@link pbmsg.HeartBeatReqInfo.verify|verify} messages.
         * @param m HeartBeatReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IHeartBeatReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeartBeatReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns HeartBeatReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.HeartBeatReqInfo;

        /**
         * Gets the default type url for HeartBeatReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace HeartBeatReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1001
        }
    }

    /** Properties of a HeartBeatAckInfo. */
    interface IHeartBeatAckInfo {

        /** HeartBeatAckInfo serverTime */
        serverTime?: (number|null);
    }

    /** Represents a HeartBeatAckInfo. */
    class HeartBeatAckInfo implements IHeartBeatAckInfo {

        /**
         * Constructs a new HeartBeatAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IHeartBeatAckInfo);

        /** HeartBeatAckInfo serverTime. */
        public serverTime: number;

        /**
         * Encodes the specified HeartBeatAckInfo message. Does not implicitly {@link pbmsg.HeartBeatAckInfo.verify|verify} messages.
         * @param m HeartBeatAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IHeartBeatAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HeartBeatAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns HeartBeatAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.HeartBeatAckInfo;

        /**
         * Gets the default type url for HeartBeatAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace HeartBeatAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1002
        }
    }

    /** Properties of a UserLoginNtfInfo. */
    interface IUserLoginNtfInfo {

        /** UserLoginNtfInfo reConnectToken */
        reConnectToken?: (string|null);

        /** UserLoginNtfInfo mapInfo */
        mapInfo?: (pbmsg.IWorldNodeData[]|null);

        /** UserLoginNtfInfo userData */
        userData?: (pbmsg.IUserActiveData|null);

        /** UserLoginNtfInfo mapMaxX */
        mapMaxX?: (number|null);

        /** UserLoginNtfInfo mapMaxY */
        mapMaxY?: (number|null);

        /** UserLoginNtfInfo collectAwards */
        collectAwards?: (string[]|null);
    }

    /** Represents a UserLoginNtfInfo. */
    class UserLoginNtfInfo implements IUserLoginNtfInfo {

        /**
         * Constructs a new UserLoginNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserLoginNtfInfo);

        /** UserLoginNtfInfo reConnectToken. */
        public reConnectToken: string;

        /** UserLoginNtfInfo mapInfo. */
        public mapInfo: pbmsg.IWorldNodeData[];

        /** UserLoginNtfInfo userData. */
        public userData?: (pbmsg.IUserActiveData|null);

        /** UserLoginNtfInfo mapMaxX. */
        public mapMaxX: number;

        /** UserLoginNtfInfo mapMaxY. */
        public mapMaxY: number;

        /** UserLoginNtfInfo collectAwards. */
        public collectAwards: string[];

        /**
         * Encodes the specified UserLoginNtfInfo message. Does not implicitly {@link pbmsg.UserLoginNtfInfo.verify|verify} messages.
         * @param m UserLoginNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserLoginNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserLoginNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserLoginNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserLoginNtfInfo;

        /**
         * Gets the default type url for UserLoginNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserLoginNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1003
        }
    }

    /** Properties of a UserCloseConnectNtfInfo. */
    interface IUserCloseConnectNtfInfo {

        /** UserCloseConnectNtfInfo closeType */
        closeType?: (pbmsg.UserCloseConnectNtfInfo.CloseType|null);
    }

    /** Represents a UserCloseConnectNtfInfo. */
    class UserCloseConnectNtfInfo implements IUserCloseConnectNtfInfo {

        /**
         * Constructs a new UserCloseConnectNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserCloseConnectNtfInfo);

        /** UserCloseConnectNtfInfo closeType. */
        public closeType: pbmsg.UserCloseConnectNtfInfo.CloseType;

        /**
         * Encodes the specified UserCloseConnectNtfInfo message. Does not implicitly {@link pbmsg.UserCloseConnectNtfInfo.verify|verify} messages.
         * @param m UserCloseConnectNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserCloseConnectNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserCloseConnectNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserCloseConnectNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserCloseConnectNtfInfo;

        /**
         * Gets the default type url for UserCloseConnectNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserCloseConnectNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1004
        }

        /** CloseType enum. */
        enum CloseType {
            Invalid = 0,
            CloseByKick = 1,
            CloseByNewConnect = 2
        }
    }

    /** Properties of a ClientPrepared. */
    interface IClientPrepared {
    }

    /** Represents a ClientPrepared. */
    class ClientPrepared implements IClientPrepared {

        /**
         * Constructs a new ClientPrepared.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClientPrepared);

        /**
         * Encodes the specified ClientPrepared message. Does not implicitly {@link pbmsg.ClientPrepared.verify|verify} messages.
         * @param m ClientPrepared message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClientPrepared, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClientPrepared message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClientPrepared
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClientPrepared;

        /**
         * Gets the default type url for ClientPrepared
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClientPrepared {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1005
        }
    }

    /** Properties of a UserMoveReqInfo. */
    interface IUserMoveReqInfo {

        /** UserMoveReqInfo targetCoord */
        targetCoord?: (pbmsg.ICoord|null);
    }

    /** Represents a UserMoveReqInfo. */
    class UserMoveReqInfo implements IUserMoveReqInfo {

        /**
         * Constructs a new UserMoveReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserMoveReqInfo);

        /** UserMoveReqInfo targetCoord. */
        public targetCoord?: (pbmsg.ICoord|null);

        /**
         * Encodes the specified UserMoveReqInfo message. Does not implicitly {@link pbmsg.UserMoveReqInfo.verify|verify} messages.
         * @param m UserMoveReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserMoveReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserMoveReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserMoveReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserMoveReqInfo;

        /**
         * Gets the default type url for UserMoveReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserMoveReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1100
        }
    }

    /** Properties of a UserMoveAckInfo. */
    interface IUserMoveAckInfo {

        /** UserMoveAckInfo code */
        code?: (pbmsg.UserMoveAckInfo.AckCode|null);

        /** UserMoveAckInfo mapInfo */
        mapInfo?: (pbmsg.IWorldNodeData[]|null);

        /** UserMoveAckInfo curCoord */
        curCoord?: (pbmsg.ICoord|null);
    }

    /** Represents a UserMoveAckInfo. */
    class UserMoveAckInfo implements IUserMoveAckInfo {

        /**
         * Constructs a new UserMoveAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserMoveAckInfo);

        /** UserMoveAckInfo code. */
        public code: pbmsg.UserMoveAckInfo.AckCode;

        /** UserMoveAckInfo mapInfo. */
        public mapInfo: pbmsg.IWorldNodeData[];

        /** UserMoveAckInfo curCoord. */
        public curCoord?: (pbmsg.ICoord|null);

        /**
         * Encodes the specified UserMoveAckInfo message. Does not implicitly {@link pbmsg.UserMoveAckInfo.verify|verify} messages.
         * @param m UserMoveAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserMoveAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserMoveAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserMoveAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserMoveAckInfo;

        /**
         * Gets the default type url for UserMoveAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserMoveAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1101
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            ErrPos = 1,
            ErrState = 2,
            PosNotAdjoining = 3
        }
    }

    /** Properties of a UserOccupyGiftReqInfo. */
    interface IUserOccupyGiftReqInfo {

        /** UserOccupyGiftReqInfo giftUId */
        giftUId?: (string|null);

        /** UserOccupyGiftReqInfo forbidHelp */
        forbidHelp?: (boolean|null);
    }

    /** Represents a UserOccupyGiftReqInfo. */
    class UserOccupyGiftReqInfo implements IUserOccupyGiftReqInfo {

        /**
         * Constructs a new UserOccupyGiftReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserOccupyGiftReqInfo);

        /** UserOccupyGiftReqInfo giftUId. */
        public giftUId: string;

        /** UserOccupyGiftReqInfo forbidHelp. */
        public forbidHelp: boolean;

        /**
         * Encodes the specified UserOccupyGiftReqInfo message. Does not implicitly {@link pbmsg.UserOccupyGiftReqInfo.verify|verify} messages.
         * @param m UserOccupyGiftReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserOccupyGiftReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserOccupyGiftReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserOccupyGiftReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserOccupyGiftReqInfo;

        /**
         * Gets the default type url for UserOccupyGiftReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserOccupyGiftReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1102
        }
    }

    /** Properties of a UserOccupyGiftAckInfo. */
    interface IUserOccupyGiftAckInfo {

        /** UserOccupyGiftAckInfo code */
        code?: (pbmsg.UserOccupyGiftAckInfo.AckCode|null);

        /** UserOccupyGiftAckInfo gift */
        gift?: (pbmsg.IGiftData|null);
    }

    /** Represents a UserOccupyGiftAckInfo. */
    class UserOccupyGiftAckInfo implements IUserOccupyGiftAckInfo {

        /**
         * Constructs a new UserOccupyGiftAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserOccupyGiftAckInfo);

        /** UserOccupyGiftAckInfo code. */
        public code: pbmsg.UserOccupyGiftAckInfo.AckCode;

        /** UserOccupyGiftAckInfo gift. */
        public gift?: (pbmsg.IGiftData|null);

        /**
         * Encodes the specified UserOccupyGiftAckInfo message. Does not implicitly {@link pbmsg.UserOccupyGiftAckInfo.verify|verify} messages.
         * @param m UserOccupyGiftAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserOccupyGiftAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserOccupyGiftAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserOccupyGiftAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserOccupyGiftAckInfo;

        /**
         * Gets the default type url for UserOccupyGiftAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserOccupyGiftAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1103
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            NoGift = 1,
            GiftBeOccupied = 2,
            AlreadyHaveGift = 3,
            AlreadyComplete = 4,
            GiftDataRefresh = 5
        }
    }

    /** Properties of a GameStartReqInfo. */
    interface IGameStartReqInfo {
    }

    /** Represents a GameStartReqInfo. */
    class GameStartReqInfo implements IGameStartReqInfo {

        /**
         * Constructs a new GameStartReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameStartReqInfo);

        /**
         * Encodes the specified GameStartReqInfo message. Does not implicitly {@link pbmsg.GameStartReqInfo.verify|verify} messages.
         * @param m GameStartReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameStartReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameStartReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameStartReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameStartReqInfo;

        /**
         * Gets the default type url for GameStartReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GameStartReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1104
        }
    }

    /** Properties of a GameStartAckInfo. */
    interface IGameStartAckInfo {

        /** GameStartAckInfo code */
        code?: (pbmsg.GameStartAckInfo.AckCode|null);

        /** GameStartAckInfo errCode */
        errCode?: (number|null);

        /** GameStartAckInfo userState */
        userState?: (pbmsg.UserActiveData.State|null);
    }

    /** Represents a GameStartAckInfo. */
    class GameStartAckInfo implements IGameStartAckInfo {

        /**
         * Constructs a new GameStartAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameStartAckInfo);

        /** GameStartAckInfo code. */
        public code: pbmsg.GameStartAckInfo.AckCode;

        /** GameStartAckInfo errCode. */
        public errCode: number;

        /** GameStartAckInfo userState. */
        public userState: pbmsg.UserActiveData.State;

        /**
         * Encodes the specified GameStartAckInfo message. Does not implicitly {@link pbmsg.GameStartAckInfo.verify|verify} messages.
         * @param m GameStartAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameStartAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameStartAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameStartAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameStartAckInfo;

        /**
         * Gets the default type url for GameStartAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GameStartAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1105
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            NoGift = 1,
            NoPermission = 2,
            GiftNoOwner = 3,
            GiftSuccess = 4,
            MaxLimit = 5
        }
    }

    /** Properties of a GameOverReqInfo. */
    interface IGameOverReqInfo {

        /** GameOverReqInfo data */
        data?: (number|null);
    }

    /** Represents a GameOverReqInfo. */
    class GameOverReqInfo implements IGameOverReqInfo {

        /**
         * Constructs a new GameOverReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameOverReqInfo);

        /** GameOverReqInfo data. */
        public data: number;

        /**
         * Encodes the specified GameOverReqInfo message. Does not implicitly {@link pbmsg.GameOverReqInfo.verify|verify} messages.
         * @param m GameOverReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameOverReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameOverReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameOverReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameOverReqInfo;

        /**
         * Gets the default type url for GameOverReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GameOverReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1106
        }
    }

    /** Properties of a GameOverAckInfo. */
    interface IGameOverAckInfo {

        /** GameOverAckInfo code */
        code?: (pbmsg.GameOverAckInfo.AckCode|null);

        /** GameOverAckInfo gameOverResp */
        gameOverResp?: (pbmsg.IGameOverResp|null);

        /** GameOverAckInfo errCode */
        errCode?: (number|null);
    }

    /** Represents a GameOverAckInfo. */
    class GameOverAckInfo implements IGameOverAckInfo {

        /**
         * Constructs a new GameOverAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameOverAckInfo);

        /** GameOverAckInfo code. */
        public code: pbmsg.GameOverAckInfo.AckCode;

        /** GameOverAckInfo gameOverResp. */
        public gameOverResp?: (pbmsg.IGameOverResp|null);

        /** GameOverAckInfo errCode. */
        public errCode: number;

        /**
         * Encodes the specified GameOverAckInfo message. Does not implicitly {@link pbmsg.GameOverAckInfo.verify|verify} messages.
         * @param m GameOverAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameOverAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameOverAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameOverAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameOverAckInfo;

        /**
         * Gets the default type url for GameOverAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GameOverAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1107
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            NotComplete = 1,
            CompleteLate = 2,
            NoPermission = 3,
            GiftNoOwner = 4,
            GiftOver = 5
        }
    }

    /** Properties of a UserStateNtfInfo. */
    interface IUserStateNtfInfo {

        /** UserStateNtfInfo showData */
        showData?: (pbmsg.IUserActionData|null);
    }

    /** Represents a UserStateNtfInfo. */
    class UserStateNtfInfo implements IUserStateNtfInfo {

        /**
         * Constructs a new UserStateNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserStateNtfInfo);

        /** UserStateNtfInfo showData. */
        public showData?: (pbmsg.IUserActionData|null);

        /**
         * Encodes the specified UserStateNtfInfo message. Does not implicitly {@link pbmsg.UserStateNtfInfo.verify|verify} messages.
         * @param m UserStateNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserStateNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserStateNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserStateNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserStateNtfInfo;

        /**
         * Gets the default type url for UserStateNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserStateNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1108
        }
    }

    /** Properties of a GiftStateChangeNtfInfo. */
    interface IGiftStateChangeNtfInfo {

        /** GiftStateChangeNtfInfo gifts */
        gifts?: (pbmsg.IGiftData|null);
    }

    /** Represents a GiftStateChangeNtfInfo. */
    class GiftStateChangeNtfInfo implements IGiftStateChangeNtfInfo {

        /**
         * Constructs a new GiftStateChangeNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGiftStateChangeNtfInfo);

        /** GiftStateChangeNtfInfo gifts. */
        public gifts?: (pbmsg.IGiftData|null);

        /**
         * Encodes the specified GiftStateChangeNtfInfo message. Does not implicitly {@link pbmsg.GiftStateChangeNtfInfo.verify|verify} messages.
         * @param m GiftStateChangeNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGiftStateChangeNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GiftStateChangeNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GiftStateChangeNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GiftStateChangeNtfInfo;

        /**
         * Gets the default type url for GiftStateChangeNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GiftStateChangeNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1109
        }
    }

    /** Properties of a CheckInReqInfo. */
    interface ICheckInReqInfo {

        /** CheckInReqInfo posX */
        posX?: (number|null);

        /** CheckInReqInfo posY */
        posY?: (number|null);
    }

    /** Represents a CheckInReqInfo. */
    class CheckInReqInfo implements ICheckInReqInfo {

        /**
         * Constructs a new CheckInReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICheckInReqInfo);

        /** CheckInReqInfo posX. */
        public posX: number;

        /** CheckInReqInfo posY. */
        public posY: number;

        /**
         * Encodes the specified CheckInReqInfo message. Does not implicitly {@link pbmsg.CheckInReqInfo.verify|verify} messages.
         * @param m CheckInReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICheckInReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CheckInReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CheckInReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CheckInReqInfo;

        /**
         * Gets the default type url for CheckInReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CheckInReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1110
        }
    }

    /** Properties of a CheckInAckInfo. */
    interface ICheckInAckInfo {

        /** CheckInAckInfo code */
        code?: (pbmsg.CheckInAckInfo.AckCode|null);

        /** CheckInAckInfo eventId */
        eventId?: (number|null);
    }

    /** Represents a CheckInAckInfo. */
    class CheckInAckInfo implements ICheckInAckInfo {

        /**
         * Constructs a new CheckInAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICheckInAckInfo);

        /** CheckInAckInfo code. */
        public code: pbmsg.CheckInAckInfo.AckCode;

        /** CheckInAckInfo eventId. */
        public eventId: number;

        /**
         * Encodes the specified CheckInAckInfo message. Does not implicitly {@link pbmsg.CheckInAckInfo.verify|verify} messages.
         * @param m CheckInAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICheckInAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CheckInAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CheckInAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CheckInAckInfo;

        /**
         * Gets the default type url for CheckInAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CheckInAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1111
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0
        }
    }

    /** Properties of a CheckInListReqInfo. */
    interface ICheckInListReqInfo {

        /** CheckInListReqInfo eventType */
        eventType?: (number|null);
    }

    /** Represents a CheckInListReqInfo. */
    class CheckInListReqInfo implements ICheckInListReqInfo {

        /**
         * Constructs a new CheckInListReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICheckInListReqInfo);

        /** CheckInListReqInfo eventType. */
        public eventType: number;

        /**
         * Encodes the specified CheckInListReqInfo message. Does not implicitly {@link pbmsg.CheckInListReqInfo.verify|verify} messages.
         * @param m CheckInListReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICheckInListReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CheckInListReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CheckInListReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CheckInListReqInfo;

        /**
         * Gets the default type url for CheckInListReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CheckInListReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1112
        }
    }

    /** Properties of a CheckInListAckInfo. */
    interface ICheckInListAckInfo {

        /** CheckInListAckInfo code */
        code?: (pbmsg.CheckInListAckInfo.AckCode|null);

        /** CheckInListAckInfo eventType */
        eventType?: (number|null);

        /** CheckInListAckInfo eventIds */
        eventIds?: (number[]|null);
    }

    /** Represents a CheckInListAckInfo. */
    class CheckInListAckInfo implements ICheckInListAckInfo {

        /**
         * Constructs a new CheckInListAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICheckInListAckInfo);

        /** CheckInListAckInfo code. */
        public code: pbmsg.CheckInListAckInfo.AckCode;

        /** CheckInListAckInfo eventType. */
        public eventType: number;

        /** CheckInListAckInfo eventIds. */
        public eventIds: number[];

        /**
         * Encodes the specified CheckInListAckInfo message. Does not implicitly {@link pbmsg.CheckInListAckInfo.verify|verify} messages.
         * @param m CheckInListAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICheckInListAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CheckInListAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CheckInListAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CheckInListAckInfo;

        /**
         * Gets the default type url for CheckInListAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CheckInListAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1113
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a UserTrendsReqInfo. */
    interface IUserTrendsReqInfo {

        /** UserTrendsReqInfo pageNo */
        pageNo?: (number|null);

        /** UserTrendsReqInfo pageSize */
        pageSize?: (number|null);
    }

    /** Represents a UserTrendsReqInfo. */
    class UserTrendsReqInfo implements IUserTrendsReqInfo {

        /**
         * Constructs a new UserTrendsReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserTrendsReqInfo);

        /** UserTrendsReqInfo pageNo. */
        public pageNo: number;

        /** UserTrendsReqInfo pageSize. */
        public pageSize: number;

        /**
         * Encodes the specified UserTrendsReqInfo message. Does not implicitly {@link pbmsg.UserTrendsReqInfo.verify|verify} messages.
         * @param m UserTrendsReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserTrendsReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserTrendsReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserTrendsReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserTrendsReqInfo;

        /**
         * Gets the default type url for UserTrendsReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserTrendsReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1114
        }
    }

    /** Properties of a UserTrendsAckInfo. */
    interface IUserTrendsAckInfo {

        /** UserTrendsAckInfo code */
        code?: (pbmsg.UserTrendsAckInfo.AckCode|null);

        /** UserTrendsAckInfo trendData */
        trendData?: (pbmsg.IUserTrendData[]|null);
    }

    /** Represents a UserTrendsAckInfo. */
    class UserTrendsAckInfo implements IUserTrendsAckInfo {

        /**
         * Constructs a new UserTrendsAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserTrendsAckInfo);

        /** UserTrendsAckInfo code. */
        public code: pbmsg.UserTrendsAckInfo.AckCode;

        /** UserTrendsAckInfo trendData. */
        public trendData: pbmsg.IUserTrendData[];

        /**
         * Encodes the specified UserTrendsAckInfo message. Does not implicitly {@link pbmsg.UserTrendsAckInfo.verify|verify} messages.
         * @param m UserTrendsAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserTrendsAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserTrendsAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserTrendsAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserTrendsAckInfo;

        /**
         * Gets the default type url for UserTrendsAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserTrendsAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1115
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of an AchievementInfoReqInfo. */
    interface IAchievementInfoReqInfo {
    }

    /** Represents an AchievementInfoReqInfo. */
    class AchievementInfoReqInfo implements IAchievementInfoReqInfo {

        /**
         * Constructs a new AchievementInfoReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAchievementInfoReqInfo);

        /**
         * Encodes the specified AchievementInfoReqInfo message. Does not implicitly {@link pbmsg.AchievementInfoReqInfo.verify|verify} messages.
         * @param m AchievementInfoReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAchievementInfoReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AchievementInfoReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AchievementInfoReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AchievementInfoReqInfo;

        /**
         * Gets the default type url for AchievementInfoReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AchievementInfoReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1116
        }
    }

    /** Properties of an AchievementInfoAckInfo. */
    interface IAchievementInfoAckInfo {

        /** AchievementInfoAckInfo code */
        code?: (pbmsg.AchievementInfoAckInfo.AckCode|null);

        /** AchievementInfoAckInfo achievement */
        achievement?: (pbmsg.IAchievement|null);

        /** AchievementInfoAckInfo titleData */
        titleData?: (pbmsg.ITitleData[]|null);
    }

    /** Represents an AchievementInfoAckInfo. */
    class AchievementInfoAckInfo implements IAchievementInfoAckInfo {

        /**
         * Constructs a new AchievementInfoAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAchievementInfoAckInfo);

        /** AchievementInfoAckInfo code. */
        public code: pbmsg.AchievementInfoAckInfo.AckCode;

        /** AchievementInfoAckInfo achievement. */
        public achievement?: (pbmsg.IAchievement|null);

        /** AchievementInfoAckInfo titleData. */
        public titleData: pbmsg.ITitleData[];

        /**
         * Encodes the specified AchievementInfoAckInfo message. Does not implicitly {@link pbmsg.AchievementInfoAckInfo.verify|verify} messages.
         * @param m AchievementInfoAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAchievementInfoAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AchievementInfoAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AchievementInfoAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AchievementInfoAckInfo;

        /**
         * Gets the default type url for AchievementInfoAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AchievementInfoAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1117
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a BindPhoneReqInfo. */
    interface IBindPhoneReqInfo {

        /** BindPhoneReqInfo phoneNumber */
        phoneNumber?: (number|null);
    }

    /** Represents a BindPhoneReqInfo. */
    class BindPhoneReqInfo implements IBindPhoneReqInfo {

        /**
         * Constructs a new BindPhoneReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IBindPhoneReqInfo);

        /** BindPhoneReqInfo phoneNumber. */
        public phoneNumber: number;

        /**
         * Encodes the specified BindPhoneReqInfo message. Does not implicitly {@link pbmsg.BindPhoneReqInfo.verify|verify} messages.
         * @param m BindPhoneReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IBindPhoneReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BindPhoneReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns BindPhoneReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.BindPhoneReqInfo;

        /**
         * Gets the default type url for BindPhoneReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace BindPhoneReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1118
        }
    }

    /** Properties of a BindPhoneAckInfo. */
    interface IBindPhoneAckInfo {

        /** BindPhoneAckInfo code */
        code?: (pbmsg.BindPhoneAckInfo.AckCode|null);
    }

    /** Represents a BindPhoneAckInfo. */
    class BindPhoneAckInfo implements IBindPhoneAckInfo {

        /**
         * Constructs a new BindPhoneAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IBindPhoneAckInfo);

        /** BindPhoneAckInfo code. */
        public code: pbmsg.BindPhoneAckInfo.AckCode;

        /**
         * Encodes the specified BindPhoneAckInfo message. Does not implicitly {@link pbmsg.BindPhoneAckInfo.verify|verify} messages.
         * @param m BindPhoneAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IBindPhoneAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BindPhoneAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns BindPhoneAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.BindPhoneAckInfo;

        /**
         * Gets the default type url for BindPhoneAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace BindPhoneAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1119
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of an AllGiftNearByNtfInfo. */
    interface IAllGiftNearByNtfInfo {

        /** AllGiftNearByNtfInfo gifts */
        gifts?: (pbmsg.IGiftData[]|null);
    }

    /** Represents an AllGiftNearByNtfInfo. */
    class AllGiftNearByNtfInfo implements IAllGiftNearByNtfInfo {

        /**
         * Constructs a new AllGiftNearByNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAllGiftNearByNtfInfo);

        /** AllGiftNearByNtfInfo gifts. */
        public gifts: pbmsg.IGiftData[];

        /**
         * Encodes the specified AllGiftNearByNtfInfo message. Does not implicitly {@link pbmsg.AllGiftNearByNtfInfo.verify|verify} messages.
         * @param m AllGiftNearByNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAllGiftNearByNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AllGiftNearByNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AllGiftNearByNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AllGiftNearByNtfInfo;

        /**
         * Gets the default type url for AllGiftNearByNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AllGiftNearByNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1120
        }
    }

    /** Properties of an AllUserNearByNtfInfo. */
    interface IAllUserNearByNtfInfo {

        /** AllUserNearByNtfInfo showData */
        showData?: (pbmsg.INodeUserData[]|null);
    }

    /** Represents an AllUserNearByNtfInfo. */
    class AllUserNearByNtfInfo implements IAllUserNearByNtfInfo {

        /**
         * Constructs a new AllUserNearByNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAllUserNearByNtfInfo);

        /** AllUserNearByNtfInfo showData. */
        public showData: pbmsg.INodeUserData[];

        /**
         * Encodes the specified AllUserNearByNtfInfo message. Does not implicitly {@link pbmsg.AllUserNearByNtfInfo.verify|verify} messages.
         * @param m AllUserNearByNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAllUserNearByNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AllUserNearByNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AllUserNearByNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AllUserNearByNtfInfo;

        /**
         * Gets the default type url for AllUserNearByNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AllUserNearByNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1121
        }
    }

    /** Properties of an EquipTitleReqInfo. */
    interface IEquipTitleReqInfo {

        /** EquipTitleReqInfo tittleId */
        tittleId?: (number|null);
    }

    /** Represents an EquipTitleReqInfo. */
    class EquipTitleReqInfo implements IEquipTitleReqInfo {

        /**
         * Constructs a new EquipTitleReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IEquipTitleReqInfo);

        /** EquipTitleReqInfo tittleId. */
        public tittleId: number;

        /**
         * Encodes the specified EquipTitleReqInfo message. Does not implicitly {@link pbmsg.EquipTitleReqInfo.verify|verify} messages.
         * @param m EquipTitleReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IEquipTitleReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EquipTitleReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns EquipTitleReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.EquipTitleReqInfo;

        /**
         * Gets the default type url for EquipTitleReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace EquipTitleReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1122
        }
    }

    /** Properties of an EquipTitleAckInfo. */
    interface IEquipTitleAckInfo {

        /** EquipTitleAckInfo code */
        code?: (pbmsg.EquipTitleAckInfo.AckCode|null);
    }

    /** Represents an EquipTitleAckInfo. */
    class EquipTitleAckInfo implements IEquipTitleAckInfo {

        /**
         * Constructs a new EquipTitleAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IEquipTitleAckInfo);

        /** EquipTitleAckInfo code. */
        public code: pbmsg.EquipTitleAckInfo.AckCode;

        /**
         * Encodes the specified EquipTitleAckInfo message. Does not implicitly {@link pbmsg.EquipTitleAckInfo.verify|verify} messages.
         * @param m EquipTitleAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IEquipTitleAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EquipTitleAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns EquipTitleAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.EquipTitleAckInfo;

        /**
         * Gets the default type url for EquipTitleAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace EquipTitleAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1123
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of an UpdateUserPositionAckInfo. */
    interface IUpdateUserPositionAckInfo {

        /** UpdateUserPositionAckInfo code */
        code?: (pbmsg.UpdateUserPositionAckInfo.AckCode|null);

        /** UpdateUserPositionAckInfo teleportTickets */
        teleportTickets?: (number|null);
    }

    /** Represents an UpdateUserPositionAckInfo. */
    class UpdateUserPositionAckInfo implements IUpdateUserPositionAckInfo {

        /**
         * Constructs a new UpdateUserPositionAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUpdateUserPositionAckInfo);

        /** UpdateUserPositionAckInfo code. */
        public code: pbmsg.UpdateUserPositionAckInfo.AckCode;

        /** UpdateUserPositionAckInfo teleportTickets. */
        public teleportTickets: number;

        /**
         * Encodes the specified UpdateUserPositionAckInfo message. Does not implicitly {@link pbmsg.UpdateUserPositionAckInfo.verify|verify} messages.
         * @param m UpdateUserPositionAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUpdateUserPositionAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an UpdateUserPositionAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UpdateUserPositionAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UpdateUserPositionAckInfo;

        /**
         * Gets the default type url for UpdateUserPositionAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UpdateUserPositionAckInfo {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a UserActionResponse. */
    interface IUserActionResponse {

        /** UserActionResponse id */
        id?: (number|null);

        /** UserActionResponse userId */
        userId?: (string|null);

        /** UserActionResponse payload */
        payload?: (Uint8Array|null);
    }

    /** Represents a UserActionResponse. */
    class UserActionResponse implements IUserActionResponse {

        /**
         * Constructs a new UserActionResponse.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserActionResponse);

        /** UserActionResponse id. */
        public id: number;

        /** UserActionResponse userId. */
        public userId: string;

        /** UserActionResponse payload. */
        public payload: Uint8Array;

        /**
         * Encodes the specified UserActionResponse message. Does not implicitly {@link pbmsg.UserActionResponse.verify|verify} messages.
         * @param m UserActionResponse message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserActionResponse, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserActionResponse message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserActionResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserActionResponse;

        /**
         * Gets the default type url for UserActionResponse
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AchieveNewTitleNtfInfo. */
    interface IAchieveNewTitleNtfInfo {

        /** AchieveNewTitleNtfInfo titleData */
        titleData?: (pbmsg.ITitleData|null);
    }

    /** Represents an AchieveNewTitleNtfInfo. */
    class AchieveNewTitleNtfInfo implements IAchieveNewTitleNtfInfo {

        /**
         * Constructs a new AchieveNewTitleNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAchieveNewTitleNtfInfo);

        /** AchieveNewTitleNtfInfo titleData. */
        public titleData?: (pbmsg.ITitleData|null);

        /**
         * Encodes the specified AchieveNewTitleNtfInfo message. Does not implicitly {@link pbmsg.AchieveNewTitleNtfInfo.verify|verify} messages.
         * @param m AchieveNewTitleNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAchieveNewTitleNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AchieveNewTitleNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AchieveNewTitleNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AchieveNewTitleNtfInfo;

        /**
         * Gets the default type url for AchieveNewTitleNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AchieveNewTitleNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1124
        }
    }

    /** Properties of a GiftChallengeSuccessNtfInfo. */
    interface IGiftChallengeSuccessNtfInfo {

        /** GiftChallengeSuccessNtfInfo user */
        user?: (pbmsg.IUserShowData|null);

        /** GiftChallengeSuccessNtfInfo reward */
        reward?: (pbmsg.IGameOverResp|null);
    }

    /** Represents a GiftChallengeSuccessNtfInfo. */
    class GiftChallengeSuccessNtfInfo implements IGiftChallengeSuccessNtfInfo {

        /**
         * Constructs a new GiftChallengeSuccessNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGiftChallengeSuccessNtfInfo);

        /** GiftChallengeSuccessNtfInfo user. */
        public user?: (pbmsg.IUserShowData|null);

        /** GiftChallengeSuccessNtfInfo reward. */
        public reward?: (pbmsg.IGameOverResp|null);

        /**
         * Encodes the specified GiftChallengeSuccessNtfInfo message. Does not implicitly {@link pbmsg.GiftChallengeSuccessNtfInfo.verify|verify} messages.
         * @param m GiftChallengeSuccessNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGiftChallengeSuccessNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GiftChallengeSuccessNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GiftChallengeSuccessNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GiftChallengeSuccessNtfInfo;

        /**
         * Gets the default type url for GiftChallengeSuccessNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GiftChallengeSuccessNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1125
        }
    }

    /** Properties of a RedDotInfoReqInfo. */
    interface IRedDotInfoReqInfo {

        /** RedDotInfoReqInfo funcType */
        funcType?: (string|null);
    }

    /** Represents a RedDotInfoReqInfo. */
    class RedDotInfoReqInfo implements IRedDotInfoReqInfo {

        /**
         * Constructs a new RedDotInfoReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRedDotInfoReqInfo);

        /** RedDotInfoReqInfo funcType. */
        public funcType: string;

        /**
         * Encodes the specified RedDotInfoReqInfo message. Does not implicitly {@link pbmsg.RedDotInfoReqInfo.verify|verify} messages.
         * @param m RedDotInfoReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRedDotInfoReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedDotInfoReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RedDotInfoReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RedDotInfoReqInfo;

        /**
         * Gets the default type url for RedDotInfoReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RedDotInfoReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1126
        }
    }

    /** Properties of a RedDotInfoAckInfo. */
    interface IRedDotInfoAckInfo {

        /** RedDotInfoAckInfo code */
        code?: (pbmsg.RedDotInfoAckInfo.AckCode|null);

        /** RedDotInfoAckInfo redDotData */
        redDotData?: (pbmsg.IRedDotInfo[]|null);
    }

    /** Represents a RedDotInfoAckInfo. */
    class RedDotInfoAckInfo implements IRedDotInfoAckInfo {

        /**
         * Constructs a new RedDotInfoAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRedDotInfoAckInfo);

        /** RedDotInfoAckInfo code. */
        public code: pbmsg.RedDotInfoAckInfo.AckCode;

        /** RedDotInfoAckInfo redDotData. */
        public redDotData: pbmsg.IRedDotInfo[];

        /**
         * Encodes the specified RedDotInfoAckInfo message. Does not implicitly {@link pbmsg.RedDotInfoAckInfo.verify|verify} messages.
         * @param m RedDotInfoAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRedDotInfoAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedDotInfoAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RedDotInfoAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RedDotInfoAckInfo;

        /**
         * Gets the default type url for RedDotInfoAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RedDotInfoAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1127
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a RedDotHaveReadReqInfo. */
    interface IRedDotHaveReadReqInfo {

        /** RedDotHaveReadReqInfo funcType */
        funcType?: (string|null);

        /** RedDotHaveReadReqInfo uuid */
        uuid?: (string|null);
    }

    /** Represents a RedDotHaveReadReqInfo. */
    class RedDotHaveReadReqInfo implements IRedDotHaveReadReqInfo {

        /**
         * Constructs a new RedDotHaveReadReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRedDotHaveReadReqInfo);

        /** RedDotHaveReadReqInfo funcType. */
        public funcType: string;

        /** RedDotHaveReadReqInfo uuid. */
        public uuid: string;

        /**
         * Encodes the specified RedDotHaveReadReqInfo message. Does not implicitly {@link pbmsg.RedDotHaveReadReqInfo.verify|verify} messages.
         * @param m RedDotHaveReadReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRedDotHaveReadReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedDotHaveReadReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RedDotHaveReadReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RedDotHaveReadReqInfo;

        /**
         * Gets the default type url for RedDotHaveReadReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RedDotHaveReadReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1128
        }
    }

    /** Properties of a RedDotHaveReadAckInfo. */
    interface IRedDotHaveReadAckInfo {

        /** RedDotHaveReadAckInfo code */
        code?: (pbmsg.RedDotHaveReadAckInfo.AckCode|null);

        /** RedDotHaveReadAckInfo funcType */
        funcType?: (string|null);

        /** RedDotHaveReadAckInfo uuid */
        uuid?: (string|null);
    }

    /** Represents a RedDotHaveReadAckInfo. */
    class RedDotHaveReadAckInfo implements IRedDotHaveReadAckInfo {

        /**
         * Constructs a new RedDotHaveReadAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRedDotHaveReadAckInfo);

        /** RedDotHaveReadAckInfo code. */
        public code: pbmsg.RedDotHaveReadAckInfo.AckCode;

        /** RedDotHaveReadAckInfo funcType. */
        public funcType: string;

        /** RedDotHaveReadAckInfo uuid. */
        public uuid: string;

        /**
         * Encodes the specified RedDotHaveReadAckInfo message. Does not implicitly {@link pbmsg.RedDotHaveReadAckInfo.verify|verify} messages.
         * @param m RedDotHaveReadAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRedDotHaveReadAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedDotHaveReadAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RedDotHaveReadAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RedDotHaveReadAckInfo;

        /**
         * Gets the default type url for RedDotHaveReadAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RedDotHaveReadAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1129
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a ChallengeMsgReadReqInfo. */
    interface IChallengeMsgReadReqInfo {

        /** ChallengeMsgReadReqInfo msgId */
        msgId?: (string|null);
    }

    /** Represents a ChallengeMsgReadReqInfo. */
    class ChallengeMsgReadReqInfo implements IChallengeMsgReadReqInfo {

        /**
         * Constructs a new ChallengeMsgReadReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IChallengeMsgReadReqInfo);

        /** ChallengeMsgReadReqInfo msgId. */
        public msgId: string;

        /**
         * Encodes the specified ChallengeMsgReadReqInfo message. Does not implicitly {@link pbmsg.ChallengeMsgReadReqInfo.verify|verify} messages.
         * @param m ChallengeMsgReadReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IChallengeMsgReadReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChallengeMsgReadReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ChallengeMsgReadReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ChallengeMsgReadReqInfo;

        /**
         * Gets the default type url for ChallengeMsgReadReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ChallengeMsgReadReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1130
        }
    }

    /** Properties of a ChallengeMsgReadAckInfo. */
    interface IChallengeMsgReadAckInfo {

        /** ChallengeMsgReadAckInfo msgId */
        msgId?: (string|null);
    }

    /** Represents a ChallengeMsgReadAckInfo. */
    class ChallengeMsgReadAckInfo implements IChallengeMsgReadAckInfo {

        /**
         * Constructs a new ChallengeMsgReadAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IChallengeMsgReadAckInfo);

        /** ChallengeMsgReadAckInfo msgId. */
        public msgId: string;

        /**
         * Encodes the specified ChallengeMsgReadAckInfo message. Does not implicitly {@link pbmsg.ChallengeMsgReadAckInfo.verify|verify} messages.
         * @param m ChallengeMsgReadAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IChallengeMsgReadAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChallengeMsgReadAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ChallengeMsgReadAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ChallengeMsgReadAckInfo;

        /**
         * Gets the default type url for ChallengeMsgReadAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ChallengeMsgReadAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1131
        }
    }

    /** Properties of a CollectAwardNtfInfo. */
    interface ICollectAwardNtfInfo {

        /** CollectAwardNtfInfo award */
        award?: (number|null);

        /** CollectAwardNtfInfo source */
        source?: (number|null);
    }

    /** Represents a CollectAwardNtfInfo. */
    class CollectAwardNtfInfo implements ICollectAwardNtfInfo {

        /**
         * Constructs a new CollectAwardNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICollectAwardNtfInfo);

        /** CollectAwardNtfInfo award. */
        public award: number;

        /** CollectAwardNtfInfo source. */
        public source: number;

        /**
         * Encodes the specified CollectAwardNtfInfo message. Does not implicitly {@link pbmsg.CollectAwardNtfInfo.verify|verify} messages.
         * @param m CollectAwardNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICollectAwardNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CollectAwardNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CollectAwardNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CollectAwardNtfInfo;

        /**
         * Gets the default type url for CollectAwardNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CollectAwardNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1132
        }
    }

    /** Properties of a CollectAwardMsgReadReqInfo. */
    interface ICollectAwardMsgReadReqInfo {

        /** CollectAwardMsgReadReqInfo msgId */
        msgId?: (number|null);
    }

    /** Represents a CollectAwardMsgReadReqInfo. */
    class CollectAwardMsgReadReqInfo implements ICollectAwardMsgReadReqInfo {

        /**
         * Constructs a new CollectAwardMsgReadReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICollectAwardMsgReadReqInfo);

        /** CollectAwardMsgReadReqInfo msgId. */
        public msgId: number;

        /**
         * Encodes the specified CollectAwardMsgReadReqInfo message. Does not implicitly {@link pbmsg.CollectAwardMsgReadReqInfo.verify|verify} messages.
         * @param m CollectAwardMsgReadReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICollectAwardMsgReadReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CollectAwardMsgReadReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CollectAwardMsgReadReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CollectAwardMsgReadReqInfo;

        /**
         * Gets the default type url for CollectAwardMsgReadReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CollectAwardMsgReadReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1133
        }
    }

    /** Properties of a CollectAwardMsgReadAckInfo. */
    interface ICollectAwardMsgReadAckInfo {

        /** CollectAwardMsgReadAckInfo msgId */
        msgId?: (string|null);
    }

    /** Represents a CollectAwardMsgReadAckInfo. */
    class CollectAwardMsgReadAckInfo implements ICollectAwardMsgReadAckInfo {

        /**
         * Constructs a new CollectAwardMsgReadAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICollectAwardMsgReadAckInfo);

        /** CollectAwardMsgReadAckInfo msgId. */
        public msgId: string;

        /**
         * Encodes the specified CollectAwardMsgReadAckInfo message. Does not implicitly {@link pbmsg.CollectAwardMsgReadAckInfo.verify|verify} messages.
         * @param m CollectAwardMsgReadAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICollectAwardMsgReadAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CollectAwardMsgReadAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CollectAwardMsgReadAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CollectAwardMsgReadAckInfo;

        /**
         * Gets the default type url for CollectAwardMsgReadAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CollectAwardMsgReadAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1134
        }
    }

    /** Properties of a GameConfig. */
    interface IGameConfig {

        /** GameConfig giftProbability */
        giftProbability?: (number|null);

        /** GameConfig multiplier */
        multiplier?: (number|null);

        /** GameConfig robotGameOver */
        robotGameOver?: (boolean|null);

        /** GameConfig worldNodeMaxPlayer */
        worldNodeMaxPlayer?: (number|null);

        /** GameConfig playerSyncMaxCountOneWorldNode */
        playerSyncMaxCountOneWorldNode?: (number|null);

        /** GameConfig giftSyncMaxPlayerCountOneWorldNode */
        giftSyncMaxPlayerCountOneWorldNode?: (number|null);
    }

    /** Represents a GameConfig. */
    class GameConfig implements IGameConfig {

        /**
         * Constructs a new GameConfig.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameConfig);

        /** GameConfig giftProbability. */
        public giftProbability: number;

        /** GameConfig multiplier. */
        public multiplier: number;

        /** GameConfig robotGameOver. */
        public robotGameOver: boolean;

        /** GameConfig worldNodeMaxPlayer. */
        public worldNodeMaxPlayer: number;

        /** GameConfig playerSyncMaxCountOneWorldNode. */
        public playerSyncMaxCountOneWorldNode: number;

        /** GameConfig giftSyncMaxPlayerCountOneWorldNode. */
        public giftSyncMaxPlayerCountOneWorldNode: number;

        /**
         * Encodes the specified GameConfig message. Does not implicitly {@link pbmsg.GameConfig.verify|verify} messages.
         * @param m GameConfig message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameConfig, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameConfig message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameConfig;

        /**
         * Gets the default type url for GameConfig
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a NewCreateGift. */
    interface INewCreateGift {

        /** NewCreateGift giftPos */
        giftPos?: (pbmsg.ICoord|null);
    }

    /** Represents a NewCreateGift. */
    class NewCreateGift implements INewCreateGift {

        /**
         * Constructs a new NewCreateGift.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.INewCreateGift);

        /** NewCreateGift giftPos. */
        public giftPos?: (pbmsg.ICoord|null);

        /**
         * Encodes the specified NewCreateGift message. Does not implicitly {@link pbmsg.NewCreateGift.verify|verify} messages.
         * @param m NewCreateGift message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.INewCreateGift, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NewCreateGift message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns NewCreateGift
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.NewCreateGift;

        /**
         * Gets the default type url for NewCreateGift
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace NewCreateGift {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1135
        }
    }

    /** Properties of a UserPlanetHomePage. */
    interface IUserPlanetHomePage {

        /** UserPlanetHomePage planetId */
        planetId?: (string|null);

        /** UserPlanetHomePage createTime */
        createTime?: (number|null);

        /** UserPlanetHomePage baseInfo */
        baseInfo?: (pbmsg.IPlanetBaseInfo|null);

        /** UserPlanetHomePage members */
        members?: (pbmsg.IMemberInfo[]|null);

        /** UserPlanetHomePage moveBlockCost */
        moveBlockCost?: (number|null);

        /** UserPlanetHomePage signInFlag */
        signInFlag?: (boolean|null);

        /** UserPlanetHomePage eatGrassCost */
        eatGrassCost?: (number|null);

        /** UserPlanetHomePage joinTime */
        joinTime?: (number|null);
    }

    /** Represents a UserPlanetHomePage. */
    class UserPlanetHomePage implements IUserPlanetHomePage {

        /**
         * Constructs a new UserPlanetHomePage.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserPlanetHomePage);

        /** UserPlanetHomePage planetId. */
        public planetId: string;

        /** UserPlanetHomePage createTime. */
        public createTime: number;

        /** UserPlanetHomePage baseInfo. */
        public baseInfo?: (pbmsg.IPlanetBaseInfo|null);

        /** UserPlanetHomePage members. */
        public members: pbmsg.IMemberInfo[];

        /** UserPlanetHomePage moveBlockCost. */
        public moveBlockCost: number;

        /** UserPlanetHomePage signInFlag. */
        public signInFlag: boolean;

        /** UserPlanetHomePage eatGrassCost. */
        public eatGrassCost: number;

        /** UserPlanetHomePage joinTime. */
        public joinTime: number;

        /**
         * Encodes the specified UserPlanetHomePage message. Does not implicitly {@link pbmsg.UserPlanetHomePage.verify|verify} messages.
         * @param m UserPlanetHomePage message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserPlanetHomePage, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserPlanetHomePage message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserPlanetHomePage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserPlanetHomePage;

        /**
         * Gets the default type url for UserPlanetHomePage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserPlanetHomePage {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1151
        }
    }

    /** Properties of a PlanetBaseInfo. */
    interface IPlanetBaseInfo {

        /** PlanetBaseInfo name */
        name?: (string|null);

        /** PlanetBaseInfo level */
        level?: (number|null);

        /** PlanetBaseInfo exp */
        exp?: (number|null);

        /** PlanetBaseInfo notice */
        notice?: (string|null);

        /** PlanetBaseInfo joinLimit */
        joinLimit?: (pbmsg.PlanetBaseInfo.EJoinLimit|null);

        /** PlanetBaseInfo skinLimitType */
        skinLimitType?: (number|null);

        /** PlanetBaseInfo nameChangeTime */
        nameChangeTime?: (number|null);

        /** PlanetBaseInfo upLevelTime */
        upLevelTime?: (number|null);

        /** PlanetBaseInfo automaticKickOpen */
        automaticKickOpen?: (boolean|null);
    }

    /** Represents a PlanetBaseInfo. */
    class PlanetBaseInfo implements IPlanetBaseInfo {

        /**
         * Constructs a new PlanetBaseInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetBaseInfo);

        /** PlanetBaseInfo name. */
        public name: string;

        /** PlanetBaseInfo level. */
        public level: number;

        /** PlanetBaseInfo exp. */
        public exp: number;

        /** PlanetBaseInfo notice. */
        public notice: string;

        /** PlanetBaseInfo joinLimit. */
        public joinLimit: pbmsg.PlanetBaseInfo.EJoinLimit;

        /** PlanetBaseInfo skinLimitType. */
        public skinLimitType: number;

        /** PlanetBaseInfo nameChangeTime. */
        public nameChangeTime: number;

        /** PlanetBaseInfo upLevelTime. */
        public upLevelTime: number;

        /** PlanetBaseInfo automaticKickOpen. */
        public automaticKickOpen: boolean;

        /**
         * Encodes the specified PlanetBaseInfo message. Does not implicitly {@link pbmsg.PlanetBaseInfo.verify|verify} messages.
         * @param m PlanetBaseInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetBaseInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetBaseInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetBaseInfo;

        /**
         * Gets the default type url for PlanetBaseInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetBaseInfo {

        /** EJoinLimit enum. */
        enum EJoinLimit {
            Default = 0,
            ALLOW_ANYONE = 1,
            NEEDS_APPROVAL = 2,
            NOT_ALLOWED = 3
        }
    }

    /** EJob enum. */
    enum EJob {
        Default = 0,
        Chief = 1,
        Admin = 2,
        Member = 3
    }

    /** Properties of a MemberInfo. */
    interface IMemberInfo {

        /** MemberInfo userId */
        userId?: (string|null);

        /** MemberInfo name */
        name?: (string|null);

        /** MemberInfo avatar */
        avatar?: (string|null);

        /** MemberInfo skin */
        skin?: (number|null);

        /** MemberInfo tableId */
        tableId?: (number|null);

        /** MemberInfo seatId */
        seatId?: (number|null);

        /** MemberInfo job */
        job?: (pbmsg.EJob|null);

        /** MemberInfo flag */
        flag?: (pbmsg.MemberInfo.ChangeFlag|null);

        /** MemberInfo activation */
        activation?: (number|null);

        /** MemberInfo areaId */
        areaId?: (number|null);

        /** MemberInfo skinCount */
        skinCount?: (number|null);

        /** MemberInfo division */
        division?: (number|null);

        /** MemberInfo lastLoginTime */
        lastLoginTime?: (number|null);

        /** MemberInfo canJoinMissions */
        canJoinMissions?: (boolean|null);

        /** MemberInfo LastUpdateJobTime */
        LastUpdateJobTime?: (number|null);

        /** MemberInfo adCode */
        adCode?: (string|null);

        /** MemberInfo fid */
        fid?: (string|null);

        /** MemberInfo joinTime */
        joinTime?: (number|null);

        /** MemberInfo lastLoginGameTime */
        lastLoginGameTime?: (number|null);
    }

    /** Represents a MemberInfo. */
    class MemberInfo implements IMemberInfo {

        /**
         * Constructs a new MemberInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMemberInfo);

        /** MemberInfo userId. */
        public userId: string;

        /** MemberInfo name. */
        public name: string;

        /** MemberInfo avatar. */
        public avatar: string;

        /** MemberInfo skin. */
        public skin: number;

        /** MemberInfo tableId. */
        public tableId: number;

        /** MemberInfo seatId. */
        public seatId: number;

        /** MemberInfo job. */
        public job: pbmsg.EJob;

        /** MemberInfo flag. */
        public flag: pbmsg.MemberInfo.ChangeFlag;

        /** MemberInfo activation. */
        public activation: number;

        /** MemberInfo areaId. */
        public areaId: number;

        /** MemberInfo skinCount. */
        public skinCount: number;

        /** MemberInfo division. */
        public division: number;

        /** MemberInfo lastLoginTime. */
        public lastLoginTime: number;

        /** MemberInfo canJoinMissions. */
        public canJoinMissions: boolean;

        /** MemberInfo LastUpdateJobTime. */
        public LastUpdateJobTime: number;

        /** MemberInfo adCode. */
        public adCode: string;

        /** MemberInfo fid. */
        public fid: string;

        /** MemberInfo joinTime. */
        public joinTime: number;

        /** MemberInfo lastLoginGameTime. */
        public lastLoginGameTime: number;

        /**
         * Encodes the specified MemberInfo message. Does not implicitly {@link pbmsg.MemberInfo.verify|verify} messages.
         * @param m MemberInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMemberInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MemberInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MemberInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MemberInfo;

        /**
         * Gets the default type url for MemberInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MemberInfo {

        /** ChangeFlag enum. */
        enum ChangeFlag {
            DefaultFlag = 0,
            Insert = 1,
            Update = 2,
            Delete = 3
        }
    }

    /** Properties of a UserPlanetMove. */
    interface IUserPlanetMove {

        /** UserPlanetMove tableId */
        tableId?: (number|null);

        /** UserPlanetMove seatId */
        seatId?: (number|null);
    }

    /** Represents a UserPlanetMove. */
    class UserPlanetMove implements IUserPlanetMove {

        /**
         * Constructs a new UserPlanetMove.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserPlanetMove);

        /** UserPlanetMove tableId. */
        public tableId: number;

        /** UserPlanetMove seatId. */
        public seatId: number;

        /**
         * Encodes the specified UserPlanetMove message. Does not implicitly {@link pbmsg.UserPlanetMove.verify|verify} messages.
         * @param m UserPlanetMove message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserPlanetMove, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserPlanetMove message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserPlanetMove
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserPlanetMove;

        /**
         * Gets the default type url for UserPlanetMove
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserPlanetMove {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1152
        }
    }

    /** Properties of a UserPlanetMoveAck. */
    interface IUserPlanetMoveAck {

        /** UserPlanetMoveAck code */
        code?: (pbmsg.UserPlanetMoveAck.AckCode|null);

        /** UserPlanetMoveAck members */
        members?: (pbmsg.IMemberInfo[]|null);
    }

    /** Represents a UserPlanetMoveAck. */
    class UserPlanetMoveAck implements IUserPlanetMoveAck {

        /**
         * Constructs a new UserPlanetMoveAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserPlanetMoveAck);

        /** UserPlanetMoveAck code. */
        public code: pbmsg.UserPlanetMoveAck.AckCode;

        /** UserPlanetMoveAck members. */
        public members: pbmsg.IMemberInfo[];

        /**
         * Encodes the specified UserPlanetMoveAck message. Does not implicitly {@link pbmsg.UserPlanetMoveAck.verify|verify} messages.
         * @param m UserPlanetMoveAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserPlanetMoveAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserPlanetMoveAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserPlanetMoveAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserPlanetMoveAck;

        /**
         * Gets the default type url for UserPlanetMoveAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserPlanetMoveAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1153
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            ErrPos = 1,
            TooFast = 2,
            TableFull = 3
        }
    }

    /** Properties of a SetPlanetBaseInfo. */
    interface ISetPlanetBaseInfo {

        /** SetPlanetBaseInfo notice */
        notice?: (string|null);

        /** SetPlanetBaseInfo name */
        name?: (string|null);

        /** SetPlanetBaseInfo joinRestriction */
        joinRestriction?: (pbmsg.SetPlanetBaseInfo.EJoinRestriction|null);

        /** SetPlanetBaseInfo skinNumLimit */
        skinNumLimit?: (number|null);
    }

    /** Represents a SetPlanetBaseInfo. */
    class SetPlanetBaseInfo implements ISetPlanetBaseInfo {

        /**
         * Constructs a new SetPlanetBaseInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISetPlanetBaseInfo);

        /** SetPlanetBaseInfo notice. */
        public notice: string;

        /** SetPlanetBaseInfo name. */
        public name: string;

        /** SetPlanetBaseInfo joinRestriction. */
        public joinRestriction: pbmsg.SetPlanetBaseInfo.EJoinRestriction;

        /** SetPlanetBaseInfo skinNumLimit. */
        public skinNumLimit: number;

        /**
         * Encodes the specified SetPlanetBaseInfo message. Does not implicitly {@link pbmsg.SetPlanetBaseInfo.verify|verify} messages.
         * @param m SetPlanetBaseInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISetPlanetBaseInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SetPlanetBaseInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SetPlanetBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SetPlanetBaseInfo;

        /**
         * Gets the default type url for SetPlanetBaseInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SetPlanetBaseInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1154
        }

        /** EJoinRestriction enum. */
        enum EJoinRestriction {
            Default = 0,
            NOT_ALLOWED = 1,
            NEEDS_APPROVAL = 2,
            ALLOW_ANYONE = 3
        }
    }

    /** Properties of a SetPlanetBaseInfoAck. */
    interface ISetPlanetBaseInfoAck {

        /** SetPlanetBaseInfoAck code */
        code?: (pbmsg.SetPlanetBaseInfoAck.AckCode|null);

        /** SetPlanetBaseInfoAck info */
        info?: (pbmsg.IPlanetBaseInfo|null);
    }

    /** Represents a SetPlanetBaseInfoAck. */
    class SetPlanetBaseInfoAck implements ISetPlanetBaseInfoAck {

        /**
         * Constructs a new SetPlanetBaseInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISetPlanetBaseInfoAck);

        /** SetPlanetBaseInfoAck code. */
        public code: pbmsg.SetPlanetBaseInfoAck.AckCode;

        /** SetPlanetBaseInfoAck info. */
        public info?: (pbmsg.IPlanetBaseInfo|null);

        /**
         * Encodes the specified SetPlanetBaseInfoAck message. Does not implicitly {@link pbmsg.SetPlanetBaseInfoAck.verify|verify} messages.
         * @param m SetPlanetBaseInfoAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISetPlanetBaseInfoAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SetPlanetBaseInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SetPlanetBaseInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SetPlanetBaseInfoAck;

        /**
         * Gets the default type url for SetPlanetBaseInfoAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SetPlanetBaseInfoAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1155
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            JobDenied = 2,
            NameSensitiveErr = 3,
            NoticeSensitiveErr = 4
        }
    }

    /** Properties of a SetPlanetUserJob. */
    interface ISetPlanetUserJob {

        /** SetPlanetUserJob uid */
        uid?: (string|null);

        /** SetPlanetUserJob job */
        job?: (pbmsg.EJob|null);
    }

    /** Represents a SetPlanetUserJob. */
    class SetPlanetUserJob implements ISetPlanetUserJob {

        /**
         * Constructs a new SetPlanetUserJob.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISetPlanetUserJob);

        /** SetPlanetUserJob uid. */
        public uid: string;

        /** SetPlanetUserJob job. */
        public job: pbmsg.EJob;

        /**
         * Encodes the specified SetPlanetUserJob message. Does not implicitly {@link pbmsg.SetPlanetUserJob.verify|verify} messages.
         * @param m SetPlanetUserJob message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISetPlanetUserJob, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SetPlanetUserJob message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SetPlanetUserJob
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SetPlanetUserJob;

        /**
         * Gets the default type url for SetPlanetUserJob
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SetPlanetUserJob {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1156
        }
    }

    /** Properties of a SetPlanetUserJobAck. */
    interface ISetPlanetUserJobAck {

        /** SetPlanetUserJobAck code */
        code?: (pbmsg.SetPlanetUserJobAck.AckCode|null);

        /** SetPlanetUserJobAck member */
        member?: (pbmsg.IMemberInfo[]|null);
    }

    /** Represents a SetPlanetUserJobAck. */
    class SetPlanetUserJobAck implements ISetPlanetUserJobAck {

        /**
         * Constructs a new SetPlanetUserJobAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISetPlanetUserJobAck);

        /** SetPlanetUserJobAck code. */
        public code: pbmsg.SetPlanetUserJobAck.AckCode;

        /** SetPlanetUserJobAck member. */
        public member: pbmsg.IMemberInfo[];

        /**
         * Encodes the specified SetPlanetUserJobAck message. Does not implicitly {@link pbmsg.SetPlanetUserJobAck.verify|verify} messages.
         * @param m SetPlanetUserJobAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISetPlanetUserJobAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SetPlanetUserJobAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SetPlanetUserJobAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SetPlanetUserJobAck;

        /**
         * Gets the default type url for SetPlanetUserJobAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SetPlanetUserJobAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1157
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            JobDenied = 2
        }
    }

    /** Properties of a GetMissionHomepage. */
    interface IGetMissionHomepage {
    }

    /** Represents a GetMissionHomepage. */
    class GetMissionHomepage implements IGetMissionHomepage {

        /**
         * Constructs a new GetMissionHomepage.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetMissionHomepage);

        /**
         * Encodes the specified GetMissionHomepage message. Does not implicitly {@link pbmsg.GetMissionHomepage.verify|verify} messages.
         * @param m GetMissionHomepage message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetMissionHomepage, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetMissionHomepage message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetMissionHomepage
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetMissionHomepage;

        /**
         * Gets the default type url for GetMissionHomepage
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetMissionHomepage {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1158
        }
    }

    /** Properties of a GetMissionHomepageAck. */
    interface IGetMissionHomepageAck {

        /** GetMissionHomepageAck Code */
        Code?: (pbmsg.GetMissionHomepageAck.AckCode|null);

        /** GetMissionHomepageAck totalStar */
        totalStar?: (number|null);

        /** GetMissionHomepageAck redeemedList */
        redeemedList?: (number[]|null);

        /** GetMissionHomepageAck missions */
        missions?: (pbmsg.GetMissionHomepageAck.IMissionInfo[]|null);

        /** GetMissionHomepageAck boxes */
        boxes?: (pbmsg.GetMissionHomepageAck.IMissionBoxInfo[]|null);
    }

    /** Represents a GetMissionHomepageAck. */
    class GetMissionHomepageAck implements IGetMissionHomepageAck {

        /**
         * Constructs a new GetMissionHomepageAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetMissionHomepageAck);

        /** GetMissionHomepageAck Code. */
        public Code: pbmsg.GetMissionHomepageAck.AckCode;

        /** GetMissionHomepageAck totalStar. */
        public totalStar: number;

        /** GetMissionHomepageAck redeemedList. */
        public redeemedList: number[];

        /** GetMissionHomepageAck missions. */
        public missions: pbmsg.GetMissionHomepageAck.IMissionInfo[];

        /** GetMissionHomepageAck boxes. */
        public boxes: pbmsg.GetMissionHomepageAck.IMissionBoxInfo[];

        /**
         * Encodes the specified GetMissionHomepageAck message. Does not implicitly {@link pbmsg.GetMissionHomepageAck.verify|verify} messages.
         * @param m GetMissionHomepageAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetMissionHomepageAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetMissionHomepageAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetMissionHomepageAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetMissionHomepageAck;

        /**
         * Gets the default type url for GetMissionHomepageAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetMissionHomepageAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1159
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }

        /** Properties of a MissionInfo. */
        interface IMissionInfo {

            /** MissionInfo missionId */
            missionId?: (number|null);

            /** MissionInfo process */
            process?: (number|null);

            /** MissionInfo uids */
            uids?: (string[]|null);

            /** MissionInfo userCount */
            userCount?: (number|null);

            /** MissionInfo type */
            type?: (number|null);

            /** MissionInfo star */
            star?: (number|null);

            /** MissionInfo exp */
            exp?: (number|null);

            /** MissionInfo desc */
            desc?: (string|null);

            /** MissionInfo title */
            title?: (string|null);

            /** MissionInfo tips */
            tips?: (string|null);
        }

        /** Represents a MissionInfo. */
        class MissionInfo implements IMissionInfo {

            /**
             * Constructs a new MissionInfo.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.GetMissionHomepageAck.IMissionInfo);

            /** MissionInfo missionId. */
            public missionId: number;

            /** MissionInfo process. */
            public process: number;

            /** MissionInfo uids. */
            public uids: string[];

            /** MissionInfo userCount. */
            public userCount: number;

            /** MissionInfo type. */
            public type: number;

            /** MissionInfo star. */
            public star: number;

            /** MissionInfo exp. */
            public exp: number;

            /** MissionInfo desc. */
            public desc: string;

            /** MissionInfo title. */
            public title: string;

            /** MissionInfo tips. */
            public tips: string;

            /**
             * Encodes the specified MissionInfo message. Does not implicitly {@link pbmsg.GetMissionHomepageAck.MissionInfo.verify|verify} messages.
             * @param m MissionInfo message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.GetMissionHomepageAck.IMissionInfo, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MissionInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetMissionHomepageAck.MissionInfo;

            /**
             * Gets the default type url for MissionInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MissionBoxInfo. */
        interface IMissionBoxInfo {

            /** MissionBoxInfo boxId */
            boxId?: (number|null);

            /** MissionBoxInfo starUnlock */
            starUnlock?: (number|null);

            /** MissionBoxInfo itemId */
            itemId?: (number|null);

            /** MissionBoxInfo itemNum */
            itemNum?: (number|null);
        }

        /** Represents a MissionBoxInfo. */
        class MissionBoxInfo implements IMissionBoxInfo {

            /**
             * Constructs a new MissionBoxInfo.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.GetMissionHomepageAck.IMissionBoxInfo);

            /** MissionBoxInfo boxId. */
            public boxId: number;

            /** MissionBoxInfo starUnlock. */
            public starUnlock: number;

            /** MissionBoxInfo itemId. */
            public itemId: number;

            /** MissionBoxInfo itemNum. */
            public itemNum: number;

            /**
             * Encodes the specified MissionBoxInfo message. Does not implicitly {@link pbmsg.GetMissionHomepageAck.MissionBoxInfo.verify|verify} messages.
             * @param m MissionBoxInfo message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.GetMissionHomepageAck.IMissionBoxInfo, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MissionBoxInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionBoxInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetMissionHomepageAck.MissionBoxInfo;

            /**
             * Gets the default type url for MissionBoxInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a ClaimMissionReward. */
    interface IClaimMissionReward {

        /** ClaimMissionReward boxId */
        boxId?: (number|null);
    }

    /** Represents a ClaimMissionReward. */
    class ClaimMissionReward implements IClaimMissionReward {

        /**
         * Constructs a new ClaimMissionReward.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimMissionReward);

        /** ClaimMissionReward boxId. */
        public boxId: number;

        /**
         * Encodes the specified ClaimMissionReward message. Does not implicitly {@link pbmsg.ClaimMissionReward.verify|verify} messages.
         * @param m ClaimMissionReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimMissionReward, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimMissionReward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimMissionReward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimMissionReward;

        /**
         * Gets the default type url for ClaimMissionReward
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimMissionReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1160
        }
    }

    /** Properties of a ClaimMissionRewardAck. */
    interface IClaimMissionRewardAck {

        /** ClaimMissionRewardAck Code */
        Code?: (pbmsg.ClaimMissionRewardAck.AckCode|null);

        /** ClaimMissionRewardAck boxId */
        boxId?: (number|null);

        /** ClaimMissionRewardAck redeemedList */
        redeemedList?: (number[]|null);

        /** ClaimMissionRewardAck items */
        items?: (pbmsg.IItem[]|null);
    }

    /** Represents a ClaimMissionRewardAck. */
    class ClaimMissionRewardAck implements IClaimMissionRewardAck {

        /**
         * Constructs a new ClaimMissionRewardAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimMissionRewardAck);

        /** ClaimMissionRewardAck Code. */
        public Code: pbmsg.ClaimMissionRewardAck.AckCode;

        /** ClaimMissionRewardAck boxId. */
        public boxId: number;

        /** ClaimMissionRewardAck redeemedList. */
        public redeemedList: number[];

        /** ClaimMissionRewardAck items. */
        public items: pbmsg.IItem[];

        /**
         * Encodes the specified ClaimMissionRewardAck message. Does not implicitly {@link pbmsg.ClaimMissionRewardAck.verify|verify} messages.
         * @param m ClaimMissionRewardAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimMissionRewardAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimMissionRewardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimMissionRewardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimMissionRewardAck;

        /**
         * Gets the default type url for ClaimMissionRewardAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimMissionRewardAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1161
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            LessStar = 2
        }
    }

    /** Properties of a UserChangeFlagAck. */
    interface IUserChangeFlagAck {

        /** UserChangeFlagAck Code */
        Code?: (pbmsg.UserChangeFlagAck.AckCode|null);

        /** UserChangeFlagAck member */
        member?: (pbmsg.IMemberInfo|null);
    }

    /** Represents a UserChangeFlagAck. */
    class UserChangeFlagAck implements IUserChangeFlagAck {

        /**
         * Constructs a new UserChangeFlagAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserChangeFlagAck);

        /** UserChangeFlagAck Code. */
        public Code: pbmsg.UserChangeFlagAck.AckCode;

        /** UserChangeFlagAck member. */
        public member?: (pbmsg.IMemberInfo|null);

        /**
         * Encodes the specified UserChangeFlagAck message. Does not implicitly {@link pbmsg.UserChangeFlagAck.verify|verify} messages.
         * @param m UserChangeFlagAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserChangeFlagAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserChangeFlagAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserChangeFlagAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserChangeFlagAck;

        /**
         * Gets the default type url for UserChangeFlagAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserChangeFlagAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1163
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a QuitPlanet. */
    interface IQuitPlanet {
    }

    /** Represents a QuitPlanet. */
    class QuitPlanet implements IQuitPlanet {

        /**
         * Constructs a new QuitPlanet.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IQuitPlanet);

        /**
         * Encodes the specified QuitPlanet message. Does not implicitly {@link pbmsg.QuitPlanet.verify|verify} messages.
         * @param m QuitPlanet message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IQuitPlanet, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitPlanet message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns QuitPlanet
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.QuitPlanet;

        /**
         * Gets the default type url for QuitPlanet
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace QuitPlanet {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1164
        }
    }

    /** Properties of a QuitPlanetAck. */
    interface IQuitPlanetAck {

        /** QuitPlanetAck code */
        code?: (pbmsg.QuitPlanetAck.AckCode|null);
    }

    /** Represents a QuitPlanetAck. */
    class QuitPlanetAck implements IQuitPlanetAck {

        /**
         * Constructs a new QuitPlanetAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IQuitPlanetAck);

        /** QuitPlanetAck code. */
        public code: pbmsg.QuitPlanetAck.AckCode;

        /**
         * Encodes the specified QuitPlanetAck message. Does not implicitly {@link pbmsg.QuitPlanetAck.verify|verify} messages.
         * @param m QuitPlanetAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IQuitPlanetAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitPlanetAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns QuitPlanetAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.QuitPlanetAck;

        /**
         * Gets the default type url for QuitPlanetAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace QuitPlanetAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1165
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a GetApplyList. */
    interface IGetApplyList {
    }

    /** Represents a GetApplyList. */
    class GetApplyList implements IGetApplyList {

        /**
         * Constructs a new GetApplyList.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetApplyList);

        /**
         * Encodes the specified GetApplyList message. Does not implicitly {@link pbmsg.GetApplyList.verify|verify} messages.
         * @param m GetApplyList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetApplyList, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetApplyList message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetApplyList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetApplyList;

        /**
         * Gets the default type url for GetApplyList
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetApplyList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1166
        }
    }

    /** Properties of a GetApplyListAck. */
    interface IGetApplyListAck {

        /** GetApplyListAck code */
        code?: (pbmsg.GetApplyListAck.AckCode|null);

        /** GetApplyListAck member */
        member?: (pbmsg.IMemberInfo[]|null);
    }

    /** Represents a GetApplyListAck. */
    class GetApplyListAck implements IGetApplyListAck {

        /**
         * Constructs a new GetApplyListAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetApplyListAck);

        /** GetApplyListAck code. */
        public code: pbmsg.GetApplyListAck.AckCode;

        /** GetApplyListAck member. */
        public member: pbmsg.IMemberInfo[];

        /**
         * Encodes the specified GetApplyListAck message. Does not implicitly {@link pbmsg.GetApplyListAck.verify|verify} messages.
         * @param m GetApplyListAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetApplyListAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetApplyListAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetApplyListAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetApplyListAck;

        /**
         * Gets the default type url for GetApplyListAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetApplyListAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1167
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            JobDenied = 2
        }
    }

    /** Properties of an ApplyForApproval. */
    interface IApplyForApproval {

        /** ApplyForApproval uid */
        uid?: (string|null);

        /** ApplyForApproval option */
        option?: (pbmsg.ApplyForApproval.OptionType|null);
    }

    /** Represents an ApplyForApproval. */
    class ApplyForApproval implements IApplyForApproval {

        /**
         * Constructs a new ApplyForApproval.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IApplyForApproval);

        /** ApplyForApproval uid. */
        public uid: string;

        /** ApplyForApproval option. */
        public option: pbmsg.ApplyForApproval.OptionType;

        /**
         * Encodes the specified ApplyForApproval message. Does not implicitly {@link pbmsg.ApplyForApproval.verify|verify} messages.
         * @param m ApplyForApproval message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IApplyForApproval, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an ApplyForApproval message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ApplyForApproval
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ApplyForApproval;

        /**
         * Gets the default type url for ApplyForApproval
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ApplyForApproval {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1168
        }

        /** OptionType enum. */
        enum OptionType {
            Default = 0,
            Agree = 1,
            Refuse = 2
        }
    }

    /** Properties of an ApplyForApprovalAck. */
    interface IApplyForApprovalAck {

        /** ApplyForApprovalAck code */
        code?: (pbmsg.ApplyForApprovalAck.AckCode|null);

        /** ApplyForApprovalAck uid */
        uid?: (string|null);
    }

    /** Represents an ApplyForApprovalAck. */
    class ApplyForApprovalAck implements IApplyForApprovalAck {

        /**
         * Constructs a new ApplyForApprovalAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IApplyForApprovalAck);

        /** ApplyForApprovalAck code. */
        public code: pbmsg.ApplyForApprovalAck.AckCode;

        /** ApplyForApprovalAck uid. */
        public uid: string;

        /**
         * Encodes the specified ApplyForApprovalAck message. Does not implicitly {@link pbmsg.ApplyForApprovalAck.verify|verify} messages.
         * @param m ApplyForApprovalAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IApplyForApprovalAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an ApplyForApprovalAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ApplyForApprovalAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ApplyForApprovalAck;

        /**
         * Gets the default type url for ApplyForApprovalAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ApplyForApprovalAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1169
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            JobDenied = 2,
            MembersFull = 3,
            Joined = 4,
            JoinedOther = 5
        }
    }

    /** Properties of a RemoveUserFromPlanet. */
    interface IRemoveUserFromPlanet {

        /** RemoveUserFromPlanet uid */
        uid?: (string|null);
    }

    /** Represents a RemoveUserFromPlanet. */
    class RemoveUserFromPlanet implements IRemoveUserFromPlanet {

        /**
         * Constructs a new RemoveUserFromPlanet.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRemoveUserFromPlanet);

        /** RemoveUserFromPlanet uid. */
        public uid: string;

        /**
         * Encodes the specified RemoveUserFromPlanet message. Does not implicitly {@link pbmsg.RemoveUserFromPlanet.verify|verify} messages.
         * @param m RemoveUserFromPlanet message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRemoveUserFromPlanet, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RemoveUserFromPlanet message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RemoveUserFromPlanet
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RemoveUserFromPlanet;

        /**
         * Gets the default type url for RemoveUserFromPlanet
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RemoveUserFromPlanet {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1170
        }
    }

    /** Properties of a RemoveUserFromPlanetAck. */
    interface IRemoveUserFromPlanetAck {

        /** RemoveUserFromPlanetAck code */
        code?: (pbmsg.RemoveUserFromPlanetAck.AckCode|null);

        /** RemoveUserFromPlanetAck uid */
        uid?: (string|null);
    }

    /** Represents a RemoveUserFromPlanetAck. */
    class RemoveUserFromPlanetAck implements IRemoveUserFromPlanetAck {

        /**
         * Constructs a new RemoveUserFromPlanetAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRemoveUserFromPlanetAck);

        /** RemoveUserFromPlanetAck code. */
        public code: pbmsg.RemoveUserFromPlanetAck.AckCode;

        /** RemoveUserFromPlanetAck uid. */
        public uid: string;

        /**
         * Encodes the specified RemoveUserFromPlanetAck message. Does not implicitly {@link pbmsg.RemoveUserFromPlanetAck.verify|verify} messages.
         * @param m RemoveUserFromPlanetAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRemoveUserFromPlanetAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RemoveUserFromPlanetAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RemoveUserFromPlanetAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RemoveUserFromPlanetAck;

        /**
         * Gets the default type url for RemoveUserFromPlanetAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RemoveUserFromPlanetAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1171
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            JobDenied = 2
        }
    }

    /** EChatChannelT enum. */
    enum EChatChannelT {
        DefaultChatT = 0,
        Planet = 1,
        Private = 2,
        WishBottle = 3,
        World = 4
    }

    /** EChatMsgT enum. */
    enum EChatMsgT {
        DefaultChatMsgT = 0,
        TextMsg = 1,
        LinkMsg = 2,
        SystemMsg = 3
    }

    /** Properties of a JoinChatType. */
    interface IJoinChatType {

        /** JoinChatType chatType */
        chatType?: (pbmsg.EChatChannelT|null);
    }

    /** Represents a JoinChatType. */
    class JoinChatType implements IJoinChatType {

        /**
         * Constructs a new JoinChatType.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IJoinChatType);

        /** JoinChatType chatType. */
        public chatType: pbmsg.EChatChannelT;

        /**
         * Encodes the specified JoinChatType message. Does not implicitly {@link pbmsg.JoinChatType.verify|verify} messages.
         * @param m JoinChatType message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IJoinChatType, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a JoinChatType message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns JoinChatType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.JoinChatType;

        /**
         * Gets the default type url for JoinChatType
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace JoinChatType {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1172
        }
    }

    /** Properties of a JoinChatTypeAck. */
    interface IJoinChatTypeAck {

        /** JoinChatTypeAck code */
        code?: (pbmsg.JoinChatTypeAck.AckCode|null);

        /** JoinChatTypeAck chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** JoinChatTypeAck seenTime */
        seenTime?: (number|null);
    }

    /** Represents a JoinChatTypeAck. */
    class JoinChatTypeAck implements IJoinChatTypeAck {

        /**
         * Constructs a new JoinChatTypeAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IJoinChatTypeAck);

        /** JoinChatTypeAck code. */
        public code: pbmsg.JoinChatTypeAck.AckCode;

        /** JoinChatTypeAck chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** JoinChatTypeAck seenTime. */
        public seenTime: number;

        /**
         * Encodes the specified JoinChatTypeAck message. Does not implicitly {@link pbmsg.JoinChatTypeAck.verify|verify} messages.
         * @param m JoinChatTypeAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IJoinChatTypeAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a JoinChatTypeAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns JoinChatTypeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.JoinChatTypeAck;

        /**
         * Gets the default type url for JoinChatTypeAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace JoinChatTypeAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1173
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a SendChatMsg. */
    interface ISendChatMsg {

        /** SendChatMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** SendChatMsg msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** SendChatMsg content */
        content?: (string|null);
    }

    /** Represents a SendChatMsg. */
    class SendChatMsg implements ISendChatMsg {

        /**
         * Constructs a new SendChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISendChatMsg);

        /** SendChatMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** SendChatMsg msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** SendChatMsg content. */
        public content: string;

        /**
         * Encodes the specified SendChatMsg message. Does not implicitly {@link pbmsg.SendChatMsg.verify|verify} messages.
         * @param m SendChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISendChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SendChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SendChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SendChatMsg;

        /**
         * Gets the default type url for SendChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SendChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1174
        }
    }

    /** EGender enum. */
    enum EGender {
        DefaultGender = 0,
        Male = 1,
        Female = 2
    }

    /** Properties of a ChatUserCommonInfo. */
    interface IChatUserCommonInfo {

        /** ChatUserCommonInfo UserId */
        UserId?: (string|null);

        /** ChatUserCommonInfo Name */
        Name?: (string|null);

        /** ChatUserCommonInfo Avatar */
        Avatar?: (string|null);

        /** ChatUserCommonInfo Skin */
        Skin?: (number|null);

        /** ChatUserCommonInfo AreaId */
        AreaId?: (number|null);

        /** ChatUserCommonInfo adCode */
        adCode?: (string|null);

        /** ChatUserCommonInfo fid */
        fid?: (string|null);

        /** ChatUserCommonInfo gender */
        gender?: (pbmsg.EGender|null);

        /** ChatUserCommonInfo headBorder */
        headBorder?: (number|null);
    }

    /** Represents a ChatUserCommonInfo. */
    class ChatUserCommonInfo implements IChatUserCommonInfo {

        /**
         * Constructs a new ChatUserCommonInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IChatUserCommonInfo);

        /** ChatUserCommonInfo UserId. */
        public UserId: string;

        /** ChatUserCommonInfo Name. */
        public Name: string;

        /** ChatUserCommonInfo Avatar. */
        public Avatar: string;

        /** ChatUserCommonInfo Skin. */
        public Skin: number;

        /** ChatUserCommonInfo AreaId. */
        public AreaId: number;

        /** ChatUserCommonInfo adCode. */
        public adCode: string;

        /** ChatUserCommonInfo fid. */
        public fid: string;

        /** ChatUserCommonInfo gender. */
        public gender: pbmsg.EGender;

        /** ChatUserCommonInfo headBorder. */
        public headBorder: number;

        /**
         * Encodes the specified ChatUserCommonInfo message. Does not implicitly {@link pbmsg.ChatUserCommonInfo.verify|verify} messages.
         * @param m ChatUserCommonInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IChatUserCommonInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatUserCommonInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ChatUserCommonInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ChatUserCommonInfo;

        /**
         * Gets the default type url for ChatUserCommonInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a SendChatMsgAck. */
    interface ISendChatMsgAck {

        /** SendChatMsgAck code */
        code?: (pbmsg.SendChatMsgAck.AckCode|null);

        /** SendChatMsgAck msg */
        msg?: (pbmsg.IChatMsgInfo|null);
    }

    /** Represents a SendChatMsgAck. */
    class SendChatMsgAck implements ISendChatMsgAck {

        /**
         * Constructs a new SendChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISendChatMsgAck);

        /** SendChatMsgAck code. */
        public code: pbmsg.SendChatMsgAck.AckCode;

        /** SendChatMsgAck msg. */
        public msg?: (pbmsg.IChatMsgInfo|null);

        /**
         * Encodes the specified SendChatMsgAck message. Does not implicitly {@link pbmsg.SendChatMsgAck.verify|verify} messages.
         * @param m SendChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISendChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SendChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SendChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SendChatMsgAck;

        /**
         * Gets the default type url for SendChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SendChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1175
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            ChatTooFast = 2,
            NoPermission = 3,
            Sensitive = 4
        }
    }

    /** Properties of a ChatMsgInfo. */
    interface IChatMsgInfo {

        /** ChatMsgInfo chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** ChatMsgInfo msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** ChatMsgInfo subType */
        subType?: (number|null);

        /** ChatMsgInfo fromUser */
        fromUser?: (pbmsg.IChatUserCommonInfo|null);

        /** ChatMsgInfo toUser */
        toUser?: (pbmsg.IChatUserCommonInfo|null);

        /** ChatMsgInfo content */
        content?: (string|null);

        /** ChatMsgInfo sendTime */
        sendTime?: (number|null);

        /** ChatMsgInfo toUid */
        toUid?: (string|null);

        /** ChatMsgInfo index */
        index?: (number|null);
    }

    /** Represents a ChatMsgInfo. */
    class ChatMsgInfo implements IChatMsgInfo {

        /**
         * Constructs a new ChatMsgInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IChatMsgInfo);

        /** ChatMsgInfo chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** ChatMsgInfo msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** ChatMsgInfo subType. */
        public subType: number;

        /** ChatMsgInfo fromUser. */
        public fromUser?: (pbmsg.IChatUserCommonInfo|null);

        /** ChatMsgInfo toUser. */
        public toUser?: (pbmsg.IChatUserCommonInfo|null);

        /** ChatMsgInfo content. */
        public content: string;

        /** ChatMsgInfo sendTime. */
        public sendTime: number;

        /** ChatMsgInfo toUid. */
        public toUid: string;

        /** ChatMsgInfo index. */
        public index: number;

        /**
         * Encodes the specified ChatMsgInfo message. Does not implicitly {@link pbmsg.ChatMsgInfo.verify|verify} messages.
         * @param m ChatMsgInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IChatMsgInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatMsgInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ChatMsgInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ChatMsgInfo;

        /**
         * Gets the default type url for ChatMsgInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a QuitChatType. */
    interface IQuitChatType {

        /** QuitChatType chatType */
        chatType?: (pbmsg.EChatChannelT|null);
    }

    /** Represents a QuitChatType. */
    class QuitChatType implements IQuitChatType {

        /**
         * Constructs a new QuitChatType.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IQuitChatType);

        /** QuitChatType chatType. */
        public chatType: pbmsg.EChatChannelT;

        /**
         * Encodes the specified QuitChatType message. Does not implicitly {@link pbmsg.QuitChatType.verify|verify} messages.
         * @param m QuitChatType message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IQuitChatType, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitChatType message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns QuitChatType
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.QuitChatType;

        /**
         * Gets the default type url for QuitChatType
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace QuitChatType {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1176
        }
    }

    /** Properties of a QuitChatTypeAck. */
    interface IQuitChatTypeAck {

        /** QuitChatTypeAck code */
        code?: (pbmsg.QuitChatTypeAck.AckCode|null);
    }

    /** Represents a QuitChatTypeAck. */
    class QuitChatTypeAck implements IQuitChatTypeAck {

        /**
         * Constructs a new QuitChatTypeAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IQuitChatTypeAck);

        /** QuitChatTypeAck code. */
        public code: pbmsg.QuitChatTypeAck.AckCode;

        /**
         * Encodes the specified QuitChatTypeAck message. Does not implicitly {@link pbmsg.QuitChatTypeAck.verify|verify} messages.
         * @param m QuitChatTypeAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IQuitChatTypeAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a QuitChatTypeAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns QuitChatTypeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.QuitChatTypeAck;

        /**
         * Gets the default type url for QuitChatTypeAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace QuitChatTypeAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1177
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a ChatConnectSuccess. */
    interface IChatConnectSuccess {
    }

    /** Represents a ChatConnectSuccess. */
    class ChatConnectSuccess implements IChatConnectSuccess {

        /**
         * Constructs a new ChatConnectSuccess.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IChatConnectSuccess);

        /**
         * Encodes the specified ChatConnectSuccess message. Does not implicitly {@link pbmsg.ChatConnectSuccess.verify|verify} messages.
         * @param m ChatConnectSuccess message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IChatConnectSuccess, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChatConnectSuccess message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ChatConnectSuccess
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ChatConnectSuccess;

        /**
         * Gets the default type url for ChatConnectSuccess
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ChatConnectSuccess {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1178
        }
    }

    /** Properties of a GetHistoryChatMsg. */
    interface IGetHistoryChatMsg {

        /** GetHistoryChatMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** GetHistoryChatMsg sendTime */
        sendTime?: (number|null);
    }

    /** Represents a GetHistoryChatMsg. */
    class GetHistoryChatMsg implements IGetHistoryChatMsg {

        /**
         * Constructs a new GetHistoryChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetHistoryChatMsg);

        /** GetHistoryChatMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** GetHistoryChatMsg sendTime. */
        public sendTime: number;

        /**
         * Encodes the specified GetHistoryChatMsg message. Does not implicitly {@link pbmsg.GetHistoryChatMsg.verify|verify} messages.
         * @param m GetHistoryChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetHistoryChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetHistoryChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetHistoryChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetHistoryChatMsg;

        /**
         * Gets the default type url for GetHistoryChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetHistoryChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1179
        }
    }

    /** Properties of a GetHistoryChatMsgAck. */
    interface IGetHistoryChatMsgAck {

        /** GetHistoryChatMsgAck code */
        code?: (pbmsg.GetHistoryChatMsgAck.AckCode|null);

        /** GetHistoryChatMsgAck chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** GetHistoryChatMsgAck msgs */
        msgs?: (pbmsg.IChatMsgInfo[]|null);

        /** GetHistoryChatMsgAck maxNum */
        maxNum?: (number|null);
    }

    /** Represents a GetHistoryChatMsgAck. */
    class GetHistoryChatMsgAck implements IGetHistoryChatMsgAck {

        /**
         * Constructs a new GetHistoryChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetHistoryChatMsgAck);

        /** GetHistoryChatMsgAck code. */
        public code: pbmsg.GetHistoryChatMsgAck.AckCode;

        /** GetHistoryChatMsgAck chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** GetHistoryChatMsgAck msgs. */
        public msgs: pbmsg.IChatMsgInfo[];

        /** GetHistoryChatMsgAck maxNum. */
        public maxNum: number;

        /**
         * Encodes the specified GetHistoryChatMsgAck message. Does not implicitly {@link pbmsg.GetHistoryChatMsgAck.verify|verify} messages.
         * @param m GetHistoryChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetHistoryChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetHistoryChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetHistoryChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetHistoryChatMsgAck;

        /**
         * Gets the default type url for GetHistoryChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetHistoryChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1180
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a ClaimDefaultPlanetCoinNum. */
    interface IClaimDefaultPlanetCoinNum {

        /** ClaimDefaultPlanetCoinNum num */
        num?: (number|null);

        /** ClaimDefaultPlanetCoinNum oldNum */
        oldNum?: (number|null);
    }

    /** Represents a ClaimDefaultPlanetCoinNum. */
    class ClaimDefaultPlanetCoinNum implements IClaimDefaultPlanetCoinNum {

        /**
         * Constructs a new ClaimDefaultPlanetCoinNum.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimDefaultPlanetCoinNum);

        /** ClaimDefaultPlanetCoinNum num. */
        public num: number;

        /** ClaimDefaultPlanetCoinNum oldNum. */
        public oldNum: number;

        /**
         * Encodes the specified ClaimDefaultPlanetCoinNum message. Does not implicitly {@link pbmsg.ClaimDefaultPlanetCoinNum.verify|verify} messages.
         * @param m ClaimDefaultPlanetCoinNum message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimDefaultPlanetCoinNum, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimDefaultPlanetCoinNum message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimDefaultPlanetCoinNum
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimDefaultPlanetCoinNum;

        /**
         * Gets the default type url for ClaimDefaultPlanetCoinNum
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimDefaultPlanetCoinNum {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1181
        }
    }

    /** Properties of a SeenMsg. */
    interface ISeenMsg {

        /** SeenMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** SeenMsg seenTime */
        seenTime?: (number|null);
    }

    /** Represents a SeenMsg. */
    class SeenMsg implements ISeenMsg {

        /**
         * Constructs a new SeenMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISeenMsg);

        /** SeenMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** SeenMsg seenTime. */
        public seenTime: number;

        /**
         * Encodes the specified SeenMsg message. Does not implicitly {@link pbmsg.SeenMsg.verify|verify} messages.
         * @param m SeenMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISeenMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SeenMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SeenMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SeenMsg;

        /**
         * Gets the default type url for SeenMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SeenMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1182
        }
    }

    /** Properties of a PlanetChatHeartBeat. */
    interface IPlanetChatHeartBeat {
    }

    /** Represents a PlanetChatHeartBeat. */
    class PlanetChatHeartBeat implements IPlanetChatHeartBeat {

        /**
         * Constructs a new PlanetChatHeartBeat.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetChatHeartBeat);

        /**
         * Encodes the specified PlanetChatHeartBeat message. Does not implicitly {@link pbmsg.PlanetChatHeartBeat.verify|verify} messages.
         * @param m PlanetChatHeartBeat message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetChatHeartBeat, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetChatHeartBeat message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetChatHeartBeat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetChatHeartBeat;

        /**
         * Gets the default type url for PlanetChatHeartBeat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetChatHeartBeat {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1183
        }
    }

    /** PlanetGameType enum. */
    enum PlanetGameType {
        Invalid = 0,
        MoveBlock = 1,
        Mahjong = 2,
        EatGrass = 3,
        StackCard = 4
    }

    /** Properties of an AskStartPlanetGame. */
    interface IAskStartPlanetGame {

        /** AskStartPlanetGame gameType */
        gameType?: (pbmsg.PlanetGameType|null);
    }

    /** Represents an AskStartPlanetGame. */
    class AskStartPlanetGame implements IAskStartPlanetGame {

        /**
         * Constructs a new AskStartPlanetGame.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAskStartPlanetGame);

        /** AskStartPlanetGame gameType. */
        public gameType: pbmsg.PlanetGameType;

        /**
         * Encodes the specified AskStartPlanetGame message. Does not implicitly {@link pbmsg.AskStartPlanetGame.verify|verify} messages.
         * @param m AskStartPlanetGame message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAskStartPlanetGame, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AskStartPlanetGame message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AskStartPlanetGame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AskStartPlanetGame;

        /**
         * Gets the default type url for AskStartPlanetGame
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AskStartPlanetGame {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1184
        }
    }

    /** Properties of an AskStartPlanetGameAck. */
    interface IAskStartPlanetGameAck {

        /** AskStartPlanetGameAck code */
        code?: (pbmsg.AskStartPlanetGameAck.AckCode|null);
    }

    /** Represents an AskStartPlanetGameAck. */
    class AskStartPlanetGameAck implements IAskStartPlanetGameAck {

        /**
         * Constructs a new AskStartPlanetGameAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAskStartPlanetGameAck);

        /** AskStartPlanetGameAck code. */
        public code: pbmsg.AskStartPlanetGameAck.AckCode;

        /**
         * Encodes the specified AskStartPlanetGameAck message. Does not implicitly {@link pbmsg.AskStartPlanetGameAck.verify|verify} messages.
         * @param m AskStartPlanetGameAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAskStartPlanetGameAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AskStartPlanetGameAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AskStartPlanetGameAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AskStartPlanetGameAck;

        /**
         * Gets the default type url for AskStartPlanetGameAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace AskStartPlanetGameAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1185
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            LessCoin = 2,
            TodayCompleted = 3,
            GameTypeNotOpen = 4,
            Updating = 5,
            NeedSettle = 6,
            WaitSettle = 7
        }
    }

    /** Properties of a ClaimPlanetGameReward. */
    interface IClaimPlanetGameReward {

        /** ClaimPlanetGameReward gameType */
        gameType?: (pbmsg.PlanetGameType|null);

        /** ClaimPlanetGameReward background */
        background?: (number|null);
    }

    /** Represents a ClaimPlanetGameReward. */
    class ClaimPlanetGameReward implements IClaimPlanetGameReward {

        /**
         * Constructs a new ClaimPlanetGameReward.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimPlanetGameReward);

        /** ClaimPlanetGameReward gameType. */
        public gameType: pbmsg.PlanetGameType;

        /** ClaimPlanetGameReward background. */
        public background: number;

        /**
         * Encodes the specified ClaimPlanetGameReward message. Does not implicitly {@link pbmsg.ClaimPlanetGameReward.verify|verify} messages.
         * @param m ClaimPlanetGameReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimPlanetGameReward, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimPlanetGameReward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimPlanetGameReward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimPlanetGameReward;

        /**
         * Gets the default type url for ClaimPlanetGameReward
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimPlanetGameReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1186
        }
    }

    /** Properties of a ClaimPlanetGameRewardAck. */
    interface IClaimPlanetGameRewardAck {

        /** ClaimPlanetGameRewardAck Code */
        Code?: (pbmsg.ClaimPlanetGameRewardAck.AckCode|null);

        /** ClaimPlanetGameRewardAck items */
        items?: (pbmsg.IItem[]|null);

        /** ClaimPlanetGameRewardAck skinId */
        skinId?: (number|null);
    }

    /** Represents a ClaimPlanetGameRewardAck. */
    class ClaimPlanetGameRewardAck implements IClaimPlanetGameRewardAck {

        /**
         * Constructs a new ClaimPlanetGameRewardAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimPlanetGameRewardAck);

        /** ClaimPlanetGameRewardAck Code. */
        public Code: pbmsg.ClaimPlanetGameRewardAck.AckCode;

        /** ClaimPlanetGameRewardAck items. */
        public items: pbmsg.IItem[];

        /** ClaimPlanetGameRewardAck skinId. */
        public skinId: number;

        /**
         * Encodes the specified ClaimPlanetGameRewardAck message. Does not implicitly {@link pbmsg.ClaimPlanetGameRewardAck.verify|verify} messages.
         * @param m ClaimPlanetGameRewardAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimPlanetGameRewardAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimPlanetGameRewardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimPlanetGameRewardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimPlanetGameRewardAck;

        /**
         * Gets the default type url for ClaimPlanetGameRewardAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimPlanetGameRewardAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1187
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            NotPay = 2,
            TodayCompleted = 3
        }
    }

    /** Properties of a PlanetHeartBeat. */
    interface IPlanetHeartBeat {
    }

    /** Represents a PlanetHeartBeat. */
    class PlanetHeartBeat implements IPlanetHeartBeat {

        /**
         * Constructs a new PlanetHeartBeat.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetHeartBeat);

        /**
         * Encodes the specified PlanetHeartBeat message. Does not implicitly {@link pbmsg.PlanetHeartBeat.verify|verify} messages.
         * @param m PlanetHeartBeat message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetHeartBeat, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetHeartBeat message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetHeartBeat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetHeartBeat;

        /**
         * Gets the default type url for PlanetHeartBeat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetHeartBeat {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1188
        }
    }

    /** Properties of a C2PS_MoveBlock_GetInfo. */
    interface IC2PS_MoveBlock_GetInfo {
    }

    /** Represents a C2PS_MoveBlock_GetInfo. */
    class C2PS_MoveBlock_GetInfo implements IC2PS_MoveBlock_GetInfo {

        /**
         * Constructs a new C2PS_MoveBlock_GetInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_MoveBlock_GetInfo);

        /**
         * Encodes the specified C2PS_MoveBlock_GetInfo message. Does not implicitly {@link pbmsg.C2PS_MoveBlock_GetInfo.verify|verify} messages.
         * @param m C2PS_MoveBlock_GetInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_MoveBlock_GetInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_MoveBlock_GetInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_MoveBlock_GetInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_MoveBlock_GetInfo;

        /**
         * Gets the default type url for C2PS_MoveBlock_GetInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_MoveBlock_GetInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1189
        }
    }

    /** Properties of a PS2C_MoveBlock_GetInfoAck. */
    interface IPS2C_MoveBlock_GetInfoAck {

        /** PS2C_MoveBlock_GetInfoAck Code */
        Code?: (pbmsg.PS2C_MoveBlock_GetInfoAck.AckCode|null);

        /** PS2C_MoveBlock_GetInfoAck winNum */
        winNum?: (number|null);

        /** PS2C_MoveBlock_GetInfoAck backgrounds */
        backgrounds?: (number[]|null);
    }

    /** Represents a PS2C_MoveBlock_GetInfoAck. */
    class PS2C_MoveBlock_GetInfoAck implements IPS2C_MoveBlock_GetInfoAck {

        /**
         * Constructs a new PS2C_MoveBlock_GetInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_MoveBlock_GetInfoAck);

        /** PS2C_MoveBlock_GetInfoAck Code. */
        public Code: pbmsg.PS2C_MoveBlock_GetInfoAck.AckCode;

        /** PS2C_MoveBlock_GetInfoAck winNum. */
        public winNum: number;

        /** PS2C_MoveBlock_GetInfoAck backgrounds. */
        public backgrounds: number[];

        /**
         * Encodes the specified PS2C_MoveBlock_GetInfoAck message. Does not implicitly {@link pbmsg.PS2C_MoveBlock_GetInfoAck.verify|verify} messages.
         * @param m PS2C_MoveBlock_GetInfoAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_MoveBlock_GetInfoAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_MoveBlock_GetInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_MoveBlock_GetInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_MoveBlock_GetInfoAck;

        /**
         * Gets the default type url for PS2C_MoveBlock_GetInfoAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_MoveBlock_GetInfoAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1190
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a ClaimUpdatePlanetCoinNum. */
    interface IClaimUpdatePlanetCoinNum {

        /** ClaimUpdatePlanetCoinNum num */
        num?: (number|null);

        /** ClaimUpdatePlanetCoinNum oldNum */
        oldNum?: (number|null);
    }

    /** Represents a ClaimUpdatePlanetCoinNum. */
    class ClaimUpdatePlanetCoinNum implements IClaimUpdatePlanetCoinNum {

        /**
         * Constructs a new ClaimUpdatePlanetCoinNum.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IClaimUpdatePlanetCoinNum);

        /** ClaimUpdatePlanetCoinNum num. */
        public num: number;

        /** ClaimUpdatePlanetCoinNum oldNum. */
        public oldNum: number;

        /**
         * Encodes the specified ClaimUpdatePlanetCoinNum message. Does not implicitly {@link pbmsg.ClaimUpdatePlanetCoinNum.verify|verify} messages.
         * @param m ClaimUpdatePlanetCoinNum message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IClaimUpdatePlanetCoinNum, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClaimUpdatePlanetCoinNum message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClaimUpdatePlanetCoinNum
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.ClaimUpdatePlanetCoinNum;

        /**
         * Gets the default type url for ClaimUpdatePlanetCoinNum
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace ClaimUpdatePlanetCoinNum {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1191
        }
    }

    /** Properties of a C2PS_GetPlanetCoinNum. */
    interface IC2PS_GetPlanetCoinNum {
    }

    /** Represents a C2PS_GetPlanetCoinNum. */
    class C2PS_GetPlanetCoinNum implements IC2PS_GetPlanetCoinNum {

        /**
         * Constructs a new C2PS_GetPlanetCoinNum.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_GetPlanetCoinNum);

        /**
         * Encodes the specified C2PS_GetPlanetCoinNum message. Does not implicitly {@link pbmsg.C2PS_GetPlanetCoinNum.verify|verify} messages.
         * @param m C2PS_GetPlanetCoinNum message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_GetPlanetCoinNum, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_GetPlanetCoinNum message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_GetPlanetCoinNum
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_GetPlanetCoinNum;

        /**
         * Gets the default type url for C2PS_GetPlanetCoinNum
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_GetPlanetCoinNum {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1196
        }
    }

    /** Properties of a PS2C_GetPlanetCoinNumAck. */
    interface IPS2C_GetPlanetCoinNumAck {

        /** PS2C_GetPlanetCoinNumAck code */
        code?: (pbmsg.PS2C_GetPlanetCoinNumAck.AckCode|null);

        /** PS2C_GetPlanetCoinNumAck coinCount */
        coinCount?: (number|null);
    }

    /** Represents a PS2C_GetPlanetCoinNumAck. */
    class PS2C_GetPlanetCoinNumAck implements IPS2C_GetPlanetCoinNumAck {

        /**
         * Constructs a new PS2C_GetPlanetCoinNumAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_GetPlanetCoinNumAck);

        /** PS2C_GetPlanetCoinNumAck code. */
        public code: pbmsg.PS2C_GetPlanetCoinNumAck.AckCode;

        /** PS2C_GetPlanetCoinNumAck coinCount. */
        public coinCount: number;

        /**
         * Encodes the specified PS2C_GetPlanetCoinNumAck message. Does not implicitly {@link pbmsg.PS2C_GetPlanetCoinNumAck.verify|verify} messages.
         * @param m PS2C_GetPlanetCoinNumAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_GetPlanetCoinNumAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_GetPlanetCoinNumAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlanetCoinNumAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetPlanetCoinNumAck;

        /**
         * Gets the default type url for PS2C_GetPlanetCoinNumAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_GetPlanetCoinNumAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1197
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a C2PS_UserSignIn. */
    interface IC2PS_UserSignIn {
    }

    /** Represents a C2PS_UserSignIn. */
    class C2PS_UserSignIn implements IC2PS_UserSignIn {

        /**
         * Constructs a new C2PS_UserSignIn.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_UserSignIn);

        /**
         * Encodes the specified C2PS_UserSignIn message. Does not implicitly {@link pbmsg.C2PS_UserSignIn.verify|verify} messages.
         * @param m C2PS_UserSignIn message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_UserSignIn, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_UserSignIn message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_UserSignIn
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_UserSignIn;

        /**
         * Gets the default type url for C2PS_UserSignIn
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_UserSignIn {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1198
        }
    }

    /** Properties of a PS2C_UserSignInAck. */
    interface IPS2C_UserSignInAck {

        /** PS2C_UserSignInAck code */
        code?: (pbmsg.PS2C_UserSignInAck.AckCode|null);

        /** PS2C_UserSignInAck addCoinCount */
        addCoinCount?: (number|null);

        /** PS2C_UserSignInAck coinCount */
        coinCount?: (number|null);

        /** PS2C_UserSignInAck items */
        items?: (pbmsg.IItem[]|null);
    }

    /** Represents a PS2C_UserSignInAck. */
    class PS2C_UserSignInAck implements IPS2C_UserSignInAck {

        /**
         * Constructs a new PS2C_UserSignInAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_UserSignInAck);

        /** PS2C_UserSignInAck code. */
        public code: pbmsg.PS2C_UserSignInAck.AckCode;

        /** PS2C_UserSignInAck addCoinCount. */
        public addCoinCount: number;

        /** PS2C_UserSignInAck coinCount. */
        public coinCount: number;

        /** PS2C_UserSignInAck items. */
        public items: pbmsg.IItem[];

        /**
         * Encodes the specified PS2C_UserSignInAck message. Does not implicitly {@link pbmsg.PS2C_UserSignInAck.verify|verify} messages.
         * @param m PS2C_UserSignInAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_UserSignInAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_UserSignInAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_UserSignInAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_UserSignInAck;

        /**
         * Gets the default type url for PS2C_UserSignInAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_UserSignInAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1199
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            TodayAlreadyGot = 2
        }
    }

    /** EMahjongPos enum. */
    enum EMahjongPos {
        East = 0,
        South = 1,
        West = 2,
        North = 3
    }

    /** Properties of a MahjongPlayer. */
    interface IMahjongPlayer {

        /** MahjongPlayer userId */
        userId?: (string|null);

        /** MahjongPlayer name */
        name?: (string|null);

        /** MahjongPlayer avatar */
        avatar?: (string|null);

        /** MahjongPlayer skin */
        skin?: (number|null);

        /** MahjongPlayer areaId */
        areaId?: (number|null);

        /** MahjongPlayer pos */
        pos?: (pbmsg.EMahjongPos|null);

        /** MahjongPlayer state */
        state?: (pbmsg.MahjongPlayer.EState|null);

        /** MahjongPlayer isQuickStart */
        isQuickStart?: (boolean|null);

        /** MahjongPlayer isTrusteeship */
        isTrusteeship?: (boolean|null);

        /** MahjongPlayer adCode */
        adCode?: (string|null);

        /** MahjongPlayer fid */
        fid?: (string|null);
    }

    /** Represents a MahjongPlayer. */
    class MahjongPlayer implements IMahjongPlayer {

        /**
         * Constructs a new MahjongPlayer.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongPlayer);

        /** MahjongPlayer userId. */
        public userId: string;

        /** MahjongPlayer name. */
        public name: string;

        /** MahjongPlayer avatar. */
        public avatar: string;

        /** MahjongPlayer skin. */
        public skin: number;

        /** MahjongPlayer areaId. */
        public areaId: number;

        /** MahjongPlayer pos. */
        public pos: pbmsg.EMahjongPos;

        /** MahjongPlayer state. */
        public state: pbmsg.MahjongPlayer.EState;

        /** MahjongPlayer isQuickStart. */
        public isQuickStart: boolean;

        /** MahjongPlayer isTrusteeship. */
        public isTrusteeship: boolean;

        /** MahjongPlayer adCode. */
        public adCode: string;

        /** MahjongPlayer fid. */
        public fid: string;

        /**
         * Encodes the specified MahjongPlayer message. Does not implicitly {@link pbmsg.MahjongPlayer.verify|verify} messages.
         * @param m MahjongPlayer message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongPlayer, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPlayer message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongPlayer
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongPlayer;

        /**
         * Gets the default type url for MahjongPlayer
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongPlayer {

        /** EState enum. */
        enum EState {
            Default = 0,
            NotReady = 1,
            Ready = 2,
            Playing = 3
        }
    }

    /** Properties of a MahjongRoom. */
    interface IMahjongRoom {

        /** MahjongRoom roomUid */
        roomUid?: (string|null);

        /** MahjongRoom players */
        players?: (pbmsg.IMahjongPlayer[]|null);

        /** MahjongRoom state */
        state?: (pbmsg.MahjongRoom.EState|null);

        /** MahjongRoom homeOwnerId */
        homeOwnerId?: (string|null);
    }

    /** Represents a MahjongRoom. */
    class MahjongRoom implements IMahjongRoom {

        /**
         * Constructs a new MahjongRoom.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongRoom);

        /** MahjongRoom roomUid. */
        public roomUid: string;

        /** MahjongRoom players. */
        public players: pbmsg.IMahjongPlayer[];

        /** MahjongRoom state. */
        public state: pbmsg.MahjongRoom.EState;

        /** MahjongRoom homeOwnerId. */
        public homeOwnerId: string;

        /**
         * Encodes the specified MahjongRoom message. Does not implicitly {@link pbmsg.MahjongRoom.verify|verify} messages.
         * @param m MahjongRoom message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongRoom, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongRoom message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongRoom;

        /**
         * Gets the default type url for MahjongRoom
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongRoom {

        /** EState enum. */
        enum EState {
            Default = 0,
            WaitStart = 1,
            Matching = 2,
            Playing = 3,
            Dissmiss = 4
        }
    }

    /** Properties of a MahjongQuickStart. */
    interface IMahjongQuickStart {
    }

    /** Represents a MahjongQuickStart. */
    class MahjongQuickStart implements IMahjongQuickStart {

        /**
         * Constructs a new MahjongQuickStart.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongQuickStart);

        /**
         * Encodes the specified MahjongQuickStart message. Does not implicitly {@link pbmsg.MahjongQuickStart.verify|verify} messages.
         * @param m MahjongQuickStart message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongQuickStart, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongQuickStart message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongQuickStart
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongQuickStart;

        /**
         * Gets the default type url for MahjongQuickStart
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongQuickStart {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1201
        }
    }

    /** Properties of a MahjongQuickStartAck. */
    interface IMahjongQuickStartAck {

        /** MahjongQuickStartAck code */
        code?: (pbmsg.MahjongQuickStartAck.AckCode|null);
    }

    /** Represents a MahjongQuickStartAck. */
    class MahjongQuickStartAck implements IMahjongQuickStartAck {

        /**
         * Constructs a new MahjongQuickStartAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongQuickStartAck);

        /** MahjongQuickStartAck code. */
        public code: pbmsg.MahjongQuickStartAck.AckCode;

        /**
         * Encodes the specified MahjongQuickStartAck message. Does not implicitly {@link pbmsg.MahjongQuickStartAck.verify|verify} messages.
         * @param m MahjongQuickStartAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongQuickStartAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongQuickStartAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongQuickStartAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongQuickStartAck;

        /**
         * Gets the default type url for MahjongQuickStartAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongQuickStartAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1202
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            NotEnoughCoin = 2,
            NotReady = 3,
            Updating = 4
        }
    }

    /** Properties of a MahjongShareRoom. */
    interface IMahjongShareRoom {
    }

    /** Represents a MahjongShareRoom. */
    class MahjongShareRoom implements IMahjongShareRoom {

        /**
         * Constructs a new MahjongShareRoom.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongShareRoom);

        /**
         * Encodes the specified MahjongShareRoom message. Does not implicitly {@link pbmsg.MahjongShareRoom.verify|verify} messages.
         * @param m MahjongShareRoom message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongShareRoom, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongShareRoom message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongShareRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongShareRoom;

        /**
         * Gets the default type url for MahjongShareRoom
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongShareRoom {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1203
        }
    }

    /** Properties of a MahjongShareRoomAck. */
    interface IMahjongShareRoomAck {

        /** MahjongShareRoomAck code */
        code?: (pbmsg.MahjongShareRoomAck.AckCode|null);

        /** MahjongShareRoomAck roomUid */
        roomUid?: (string|null);
    }

    /** Represents a MahjongShareRoomAck. */
    class MahjongShareRoomAck implements IMahjongShareRoomAck {

        /**
         * Constructs a new MahjongShareRoomAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongShareRoomAck);

        /** MahjongShareRoomAck code. */
        public code: pbmsg.MahjongShareRoomAck.AckCode;

        /** MahjongShareRoomAck roomUid. */
        public roomUid: string;

        /**
         * Encodes the specified MahjongShareRoomAck message. Does not implicitly {@link pbmsg.MahjongShareRoomAck.verify|verify} messages.
         * @param m MahjongShareRoomAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongShareRoomAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongShareRoomAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongShareRoomAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongShareRoomAck;

        /**
         * Gets the default type url for MahjongShareRoomAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongShareRoomAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1204
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            RoomNotExist = 2,
            RoomMatching = 3,
            RoomUidNotFound = 4,
            NotEnoughCoin = 5
        }
    }

    /** Properties of a MahjongEnterRoom. */
    interface IMahjongEnterRoom {

        /** MahjongEnterRoom roomUid */
        roomUid?: (string|null);
    }

    /** Represents a MahjongEnterRoom. */
    class MahjongEnterRoom implements IMahjongEnterRoom {

        /**
         * Constructs a new MahjongEnterRoom.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterRoom);

        /** MahjongEnterRoom roomUid. */
        public roomUid: string;

        /**
         * Encodes the specified MahjongEnterRoom message. Does not implicitly {@link pbmsg.MahjongEnterRoom.verify|verify} messages.
         * @param m MahjongEnterRoom message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterRoom, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterRoom message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterRoom;

        /**
         * Gets the default type url for MahjongEnterRoom
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterRoom {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1205
        }
    }

    /** Properties of a MahjongEnterRoomAck. */
    interface IMahjongEnterRoomAck {

        /** MahjongEnterRoomAck code */
        code?: (pbmsg.MahjongEnterRoomAck.AckCode|null);
    }

    /** Represents a MahjongEnterRoomAck. */
    class MahjongEnterRoomAck implements IMahjongEnterRoomAck {

        /**
         * Constructs a new MahjongEnterRoomAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterRoomAck);

        /** MahjongEnterRoomAck code. */
        public code: pbmsg.MahjongEnterRoomAck.AckCode;

        /**
         * Encodes the specified MahjongEnterRoomAck message. Does not implicitly {@link pbmsg.MahjongEnterRoomAck.verify|verify} messages.
         * @param m MahjongEnterRoomAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterRoomAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterRoomAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterRoomAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterRoomAck;

        /**
         * Gets the default type url for MahjongEnterRoomAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterRoomAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1206
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            RoomNotExist = 1,
            RoomFull = 2,
            RoomPlaying = 3,
            Matching = 4,
            NoPlanet = 5,
            NotEnoughCoin = 6
        }
    }

    /** Properties of a MahjongReady. */
    interface IMahjongReady {
    }

    /** Represents a MahjongReady. */
    class MahjongReady implements IMahjongReady {

        /**
         * Constructs a new MahjongReady.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongReady);

        /**
         * Encodes the specified MahjongReady message. Does not implicitly {@link pbmsg.MahjongReady.verify|verify} messages.
         * @param m MahjongReady message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongReady, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongReady message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongReady
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongReady;

        /**
         * Gets the default type url for MahjongReady
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongReady {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1207
        }
    }

    /** Properties of a MahjongReadyAck. */
    interface IMahjongReadyAck {

        /** MahjongReadyAck code */
        code?: (pbmsg.MahjongReadyAck.AckCode|null);
    }

    /** Represents a MahjongReadyAck. */
    class MahjongReadyAck implements IMahjongReadyAck {

        /**
         * Constructs a new MahjongReadyAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongReadyAck);

        /** MahjongReadyAck code. */
        public code: pbmsg.MahjongReadyAck.AckCode;

        /**
         * Encodes the specified MahjongReadyAck message. Does not implicitly {@link pbmsg.MahjongReadyAck.verify|verify} messages.
         * @param m MahjongReadyAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongReadyAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongReadyAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongReadyAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongReadyAck;

        /**
         * Gets the default type url for MahjongReadyAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongReadyAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1208
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            NotEnoughCoin = 2
        }
    }

    /** Properties of a MahjongKick. */
    interface IMahjongKick {

        /** MahjongKick pos */
        pos?: (pbmsg.EMahjongPos|null);
    }

    /** Represents a MahjongKick. */
    class MahjongKick implements IMahjongKick {

        /**
         * Constructs a new MahjongKick.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongKick);

        /** MahjongKick pos. */
        public pos: pbmsg.EMahjongPos;

        /**
         * Encodes the specified MahjongKick message. Does not implicitly {@link pbmsg.MahjongKick.verify|verify} messages.
         * @param m MahjongKick message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongKick, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongKick message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongKick
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongKick;

        /**
         * Gets the default type url for MahjongKick
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongKick {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1209
        }
    }

    /** Properties of a MahjongKickAck. */
    interface IMahjongKickAck {

        /** MahjongKickAck code */
        code?: (pbmsg.MahjongKickAck.AckCode|null);

        /** MahjongKickAck pos */
        pos?: (pbmsg.EMahjongPos|null);
    }

    /** Represents a MahjongKickAck. */
    class MahjongKickAck implements IMahjongKickAck {

        /**
         * Constructs a new MahjongKickAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongKickAck);

        /** MahjongKickAck code. */
        public code: pbmsg.MahjongKickAck.AckCode;

        /** MahjongKickAck pos. */
        public pos: pbmsg.EMahjongPos;

        /**
         * Encodes the specified MahjongKickAck message. Does not implicitly {@link pbmsg.MahjongKickAck.verify|verify} messages.
         * @param m MahjongKickAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongKickAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongKickAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongKickAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongKickAck;

        /**
         * Gets the default type url for MahjongKickAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongKickAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1210
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            RoomDismiss = 2
        }
    }

    /** Properties of a MahjongTrusteeship. */
    interface IMahjongTrusteeship {

        /** MahjongTrusteeship trusteeship */
        trusteeship?: (boolean|null);
    }

    /** Represents a MahjongTrusteeship. */
    class MahjongTrusteeship implements IMahjongTrusteeship {

        /**
         * Constructs a new MahjongTrusteeship.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongTrusteeship);

        /** MahjongTrusteeship trusteeship. */
        public trusteeship: boolean;

        /**
         * Encodes the specified MahjongTrusteeship message. Does not implicitly {@link pbmsg.MahjongTrusteeship.verify|verify} messages.
         * @param m MahjongTrusteeship message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongTrusteeship, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongTrusteeship message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongTrusteeship
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongTrusteeship;

        /**
         * Gets the default type url for MahjongTrusteeship
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongTrusteeship {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1211
        }
    }

    /** Properties of a MahjongTrusteeshipAck. */
    interface IMahjongTrusteeshipAck {

        /** MahjongTrusteeshipAck code */
        code?: (pbmsg.MahjongTrusteeshipAck.AckCode|null);

        /** MahjongTrusteeshipAck trusteeship */
        trusteeship?: (boolean|null);
    }

    /** Represents a MahjongTrusteeshipAck. */
    class MahjongTrusteeshipAck implements IMahjongTrusteeshipAck {

        /**
         * Constructs a new MahjongTrusteeshipAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongTrusteeshipAck);

        /** MahjongTrusteeshipAck code. */
        public code: pbmsg.MahjongTrusteeshipAck.AckCode;

        /** MahjongTrusteeshipAck trusteeship. */
        public trusteeship: boolean;

        /**
         * Encodes the specified MahjongTrusteeshipAck message. Does not implicitly {@link pbmsg.MahjongTrusteeshipAck.verify|verify} messages.
         * @param m MahjongTrusteeshipAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongTrusteeshipAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongTrusteeshipAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongTrusteeshipAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongTrusteeshipAck;

        /**
         * Gets the default type url for MahjongTrusteeshipAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongTrusteeshipAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1212
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a MahjongExitRoom. */
    interface IMahjongExitRoom {
    }

    /** Represents a MahjongExitRoom. */
    class MahjongExitRoom implements IMahjongExitRoom {

        /**
         * Constructs a new MahjongExitRoom.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongExitRoom);

        /**
         * Encodes the specified MahjongExitRoom message. Does not implicitly {@link pbmsg.MahjongExitRoom.verify|verify} messages.
         * @param m MahjongExitRoom message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongExitRoom, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongExitRoom message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongExitRoom
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongExitRoom;

        /**
         * Gets the default type url for MahjongExitRoom
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongExitRoom {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1213
        }
    }

    /** Properties of a MahjongExitRoomAck. */
    interface IMahjongExitRoomAck {

        /** MahjongExitRoomAck code */
        code?: (pbmsg.MahjongExitRoomAck.AckCode|null);
    }

    /** Represents a MahjongExitRoomAck. */
    class MahjongExitRoomAck implements IMahjongExitRoomAck {

        /**
         * Constructs a new MahjongExitRoomAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongExitRoomAck);

        /** MahjongExitRoomAck code. */
        public code: pbmsg.MahjongExitRoomAck.AckCode;

        /**
         * Encodes the specified MahjongExitRoomAck message. Does not implicitly {@link pbmsg.MahjongExitRoomAck.verify|verify} messages.
         * @param m MahjongExitRoomAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongExitRoomAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongExitRoomAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongExitRoomAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongExitRoomAck;

        /**
         * Gets the default type url for MahjongExitRoomAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongExitRoomAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1214
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a MahjongRoomStateSync. */
    interface IMahjongRoomStateSync {

        /** MahjongRoomStateSync roomInfo */
        roomInfo?: (pbmsg.IMahjongRoom|null);
    }

    /** Represents a MahjongRoomStateSync. */
    class MahjongRoomStateSync implements IMahjongRoomStateSync {

        /**
         * Constructs a new MahjongRoomStateSync.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongRoomStateSync);

        /** MahjongRoomStateSync roomInfo. */
        public roomInfo?: (pbmsg.IMahjongRoom|null);

        /**
         * Encodes the specified MahjongRoomStateSync message. Does not implicitly {@link pbmsg.MahjongRoomStateSync.verify|verify} messages.
         * @param m MahjongRoomStateSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongRoomStateSync, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongRoomStateSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongRoomStateSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongRoomStateSync;

        /**
         * Gets the default type url for MahjongRoomStateSync
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongRoomStateSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1215
        }
    }

    /** Properties of a MahjongPlayerSync. */
    interface IMahjongPlayerSync {

        /** MahjongPlayerSync player */
        player?: (pbmsg.IMahjongPlayer|null);
    }

    /** Represents a MahjongPlayerSync. */
    class MahjongPlayerSync implements IMahjongPlayerSync {

        /**
         * Constructs a new MahjongPlayerSync.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongPlayerSync);

        /** MahjongPlayerSync player. */
        public player?: (pbmsg.IMahjongPlayer|null);

        /**
         * Encodes the specified MahjongPlayerSync message. Does not implicitly {@link pbmsg.MahjongPlayerSync.verify|verify} messages.
         * @param m MahjongPlayerSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongPlayerSync, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPlayerSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongPlayerSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongPlayerSync;

        /**
         * Gets the default type url for MahjongPlayerSync
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongPlayerSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1216
        }
    }

    /** Properties of a MahjongPlaying. */
    interface IMahjongPlaying {

        /** MahjongPlaying block */
        block?: (number|null);
    }

    /** Represents a MahjongPlaying. */
    class MahjongPlaying implements IMahjongPlaying {

        /**
         * Constructs a new MahjongPlaying.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongPlaying);

        /** MahjongPlaying block. */
        public block: number;

        /**
         * Encodes the specified MahjongPlaying message. Does not implicitly {@link pbmsg.MahjongPlaying.verify|verify} messages.
         * @param m MahjongPlaying message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongPlaying, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPlaying message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongPlaying
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongPlaying;

        /**
         * Gets the default type url for MahjongPlaying
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongPlaying {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1217
        }
    }

    /** Properties of a MahjongOperate. */
    interface IMahjongOperate {

        /** MahjongOperate operate */
        operate?: (pbmsg.MahjongOperate.EOperate|null);
    }

    /** Represents a MahjongOperate. */
    class MahjongOperate implements IMahjongOperate {

        /**
         * Constructs a new MahjongOperate.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongOperate);

        /** MahjongOperate operate. */
        public operate: pbmsg.MahjongOperate.EOperate;

        /**
         * Encodes the specified MahjongOperate message. Does not implicitly {@link pbmsg.MahjongOperate.verify|verify} messages.
         * @param m MahjongOperate message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongOperate, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongOperate message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongOperate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongOperate;

        /**
         * Gets the default type url for MahjongOperate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongOperate {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1218
        }

        /** EOperate enum. */
        enum EOperate {
            Default = 0,
            Peng = 1,
            Hu = 2
        }
    }

    /** Properties of a MahjongPlayerSide. */
    interface IMahjongPlayerSide {

        /** MahjongPlayerSide userId */
        userId?: (string|null);

        /** MahjongPlayerSide pos */
        pos?: (pbmsg.EMahjongPos|null);

        /** MahjongPlayerSide handBlocksAmount */
        handBlocksAmount?: (number|null);

        /** MahjongPlayerSide discardBlocks */
        discardBlocks?: (number[]|null);

        /** MahjongPlayerSide pengBlocks */
        pengBlocks?: (number[]|null);
    }

    /** Represents a MahjongPlayerSide. */
    class MahjongPlayerSide implements IMahjongPlayerSide {

        /**
         * Constructs a new MahjongPlayerSide.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongPlayerSide);

        /** MahjongPlayerSide userId. */
        public userId: string;

        /** MahjongPlayerSide pos. */
        public pos: pbmsg.EMahjongPos;

        /** MahjongPlayerSide handBlocksAmount. */
        public handBlocksAmount: number;

        /** MahjongPlayerSide discardBlocks. */
        public discardBlocks: number[];

        /** MahjongPlayerSide pengBlocks. */
        public pengBlocks: number[];

        /**
         * Encodes the specified MahjongPlayerSide message. Does not implicitly {@link pbmsg.MahjongPlayerSide.verify|verify} messages.
         * @param m MahjongPlayerSide message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongPlayerSide, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongPlayerSide message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongPlayerSide
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongPlayerSide;

        /**
         * Gets the default type url for MahjongPlayerSide
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongFinishData. */
    interface IMahjongFinishData {

        /** MahjongFinishData userId */
        userId?: (string|null);

        /** MahjongFinishData name */
        name?: (string|null);

        /** MahjongFinishData avatar */
        avatar?: (string|null);

        /** MahjongFinishData skin */
        skin?: (number|null);

        /** MahjongFinishData areaId */
        areaId?: (number|null);

        /** MahjongFinishData winCount */
        winCount?: (number|null);

        /** MahjongFinishData pos */
        pos?: (pbmsg.EMahjongPos|null);

        /** MahjongFinishData isQuickStart */
        isQuickStart?: (boolean|null);

        /** MahjongFinishData handBlocks */
        handBlocks?: (number[]|null);

        /** MahjongFinishData discardBlocks */
        discardBlocks?: (number[]|null);

        /** MahjongFinishData pengBlocks */
        pengBlocks?: (number[]|null);

        /** MahjongFinishData adCode */
        adCode?: (string|null);

        /** MahjongFinishData fid */
        fid?: (string|null);
    }

    /** Represents a MahjongFinishData. */
    class MahjongFinishData implements IMahjongFinishData {

        /**
         * Constructs a new MahjongFinishData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongFinishData);

        /** MahjongFinishData userId. */
        public userId: string;

        /** MahjongFinishData name. */
        public name: string;

        /** MahjongFinishData avatar. */
        public avatar: string;

        /** MahjongFinishData skin. */
        public skin: number;

        /** MahjongFinishData areaId. */
        public areaId: number;

        /** MahjongFinishData winCount. */
        public winCount: number;

        /** MahjongFinishData pos. */
        public pos: pbmsg.EMahjongPos;

        /** MahjongFinishData isQuickStart. */
        public isQuickStart: boolean;

        /** MahjongFinishData handBlocks. */
        public handBlocks: number[];

        /** MahjongFinishData discardBlocks. */
        public discardBlocks: number[];

        /** MahjongFinishData pengBlocks. */
        public pengBlocks: number[];

        /** MahjongFinishData adCode. */
        public adCode: string;

        /** MahjongFinishData fid. */
        public fid: string;

        /**
         * Encodes the specified MahjongFinishData message. Does not implicitly {@link pbmsg.MahjongFinishData.verify|verify} messages.
         * @param m MahjongFinishData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongFinishData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongFinishData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongFinishData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongFinishData;

        /**
         * Gets the default type url for MahjongFinishData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a MahjongTableSync. */
    interface IMahjongTableSync {

        /** MahjongTableSync sides */
        sides?: (pbmsg.IMahjongPlayerSide[]|null);

        /** MahjongTableSync handBlocks */
        handBlocks?: (number[]|null);

        /** MahjongTableSync heapBlocksAmount */
        heapBlocksAmount?: (number|null);

        /** MahjongTableSync state */
        state?: (pbmsg.MahjongTableSync.EState|null);

        /** MahjongTableSync pos */
        pos?: (pbmsg.EMahjongPos|null);
    }

    /** Represents a MahjongTableSync. */
    class MahjongTableSync implements IMahjongTableSync {

        /**
         * Constructs a new MahjongTableSync.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongTableSync);

        /** MahjongTableSync sides. */
        public sides: pbmsg.IMahjongPlayerSide[];

        /** MahjongTableSync handBlocks. */
        public handBlocks: number[];

        /** MahjongTableSync heapBlocksAmount. */
        public heapBlocksAmount: number;

        /** MahjongTableSync state. */
        public state: pbmsg.MahjongTableSync.EState;

        /** MahjongTableSync pos. */
        public pos: pbmsg.EMahjongPos;

        /**
         * Encodes the specified MahjongTableSync message. Does not implicitly {@link pbmsg.MahjongTableSync.verify|verify} messages.
         * @param m MahjongTableSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongTableSync, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongTableSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongTableSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongTableSync;

        /**
         * Gets the default type url for MahjongTableSync
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongTableSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1219
        }

        /** EState enum. */
        enum EState {
            Default = 0,
            Draw = 1,
            Discard = 2,
            Peng = 3,
            Hu = 4,
            GameOver = 5
        }
    }

    /** Properties of a MahjongGameOver. */
    interface IMahjongGameOver {

        /** MahjongGameOver finishDatas */
        finishDatas?: (pbmsg.IMahjongFinishData[]|null);

        /** MahjongGameOver heapBlocksAmount */
        heapBlocksAmount?: (number|null);

        /** MahjongGameOver winCoin */
        winCoin?: (number|null);

        /** MahjongGameOver winnerId */
        winnerId?: (string|null);

        /** MahjongGameOver roomUid */
        roomUid?: (string|null);

        /** MahjongGameOver result */
        result?: (pbmsg.MahjongGameOver.EResult|null);

        /** MahjongGameOver homeOwnerId */
        homeOwnerId?: (string|null);

        /** MahjongGameOver winnerIds */
        winnerIds?: (string[]|null);

        /** MahjongGameOver dianpaoLostCoin */
        dianpaoLostCoin?: (number|null);

        /** MahjongGameOver normalLostCoin */
        normalLostCoin?: (number|null);

        /** MahjongGameOver dianpaoLoserId */
        dianpaoLoserId?: (string|null);

        /** MahjongGameOver isZiMo */
        isZiMo?: (boolean|null);

        /** MahjongGameOver items */
        items?: (pbmsg.IItem[]|null);
    }

    /** Represents a MahjongGameOver. */
    class MahjongGameOver implements IMahjongGameOver {

        /**
         * Constructs a new MahjongGameOver.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongGameOver);

        /** MahjongGameOver finishDatas. */
        public finishDatas: pbmsg.IMahjongFinishData[];

        /** MahjongGameOver heapBlocksAmount. */
        public heapBlocksAmount: number;

        /** MahjongGameOver winCoin. */
        public winCoin: number;

        /** MahjongGameOver winnerId. */
        public winnerId: string;

        /** MahjongGameOver roomUid. */
        public roomUid: string;

        /** MahjongGameOver result. */
        public result: pbmsg.MahjongGameOver.EResult;

        /** MahjongGameOver homeOwnerId. */
        public homeOwnerId: string;

        /** MahjongGameOver winnerIds. */
        public winnerIds: string[];

        /** MahjongGameOver dianpaoLostCoin. */
        public dianpaoLostCoin: number;

        /** MahjongGameOver normalLostCoin. */
        public normalLostCoin: number;

        /** MahjongGameOver dianpaoLoserId. */
        public dianpaoLoserId: string;

        /** MahjongGameOver isZiMo. */
        public isZiMo: boolean;

        /** MahjongGameOver items. */
        public items: pbmsg.IItem[];

        /**
         * Encodes the specified MahjongGameOver message. Does not implicitly {@link pbmsg.MahjongGameOver.verify|verify} messages.
         * @param m MahjongGameOver message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongGameOver, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGameOver message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongGameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongGameOver;

        /**
         * Gets the default type url for MahjongGameOver
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongGameOver {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1220
        }

        /** EResult enum. */
        enum EResult {
            Default = 0,
            Hu = 1,
            Over = 2
        }
    }

    /** Properties of a MahjongEnterByInvite. */
    interface IMahjongEnterByInvite {

        /** MahjongEnterByInvite roomUid */
        roomUid?: (string|null);
    }

    /** Represents a MahjongEnterByInvite. */
    class MahjongEnterByInvite implements IMahjongEnterByInvite {

        /**
         * Constructs a new MahjongEnterByInvite.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterByInvite);

        /** MahjongEnterByInvite roomUid. */
        public roomUid: string;

        /**
         * Encodes the specified MahjongEnterByInvite message. Does not implicitly {@link pbmsg.MahjongEnterByInvite.verify|verify} messages.
         * @param m MahjongEnterByInvite message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterByInvite, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterByInvite message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterByInvite
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterByInvite;

        /**
         * Gets the default type url for MahjongEnterByInvite
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterByInvite {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1221
        }
    }

    /** Properties of a MahjongEnterByInviteAck. */
    interface IMahjongEnterByInviteAck {

        /** MahjongEnterByInviteAck code */
        code?: (pbmsg.MahjongEnterByInviteAck.AckCode|null);
    }

    /** Represents a MahjongEnterByInviteAck. */
    class MahjongEnterByInviteAck implements IMahjongEnterByInviteAck {

        /**
         * Constructs a new MahjongEnterByInviteAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterByInviteAck);

        /** MahjongEnterByInviteAck code. */
        public code: pbmsg.MahjongEnterByInviteAck.AckCode;

        /**
         * Encodes the specified MahjongEnterByInviteAck message. Does not implicitly {@link pbmsg.MahjongEnterByInviteAck.verify|verify} messages.
         * @param m MahjongEnterByInviteAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterByInviteAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterByInviteAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterByInviteAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterByInviteAck;

        /**
         * Gets the default type url for MahjongEnterByInviteAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterByInviteAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1222
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            RoomFull = 2,
            GameStarted = 3,
            RoomDisbanded = 4
        }
    }

    /** Properties of a PlanetEnterScene. */
    interface IPlanetEnterScene {
    }

    /** Represents a PlanetEnterScene. */
    class PlanetEnterScene implements IPlanetEnterScene {

        /**
         * Constructs a new PlanetEnterScene.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetEnterScene);

        /**
         * Encodes the specified PlanetEnterScene message. Does not implicitly {@link pbmsg.PlanetEnterScene.verify|verify} messages.
         * @param m PlanetEnterScene message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetEnterScene, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetEnterScene message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetEnterScene
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetEnterScene;

        /**
         * Gets the default type url for PlanetEnterScene
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetEnterScene {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1224
        }
    }

    /** Properties of a MahjongEnterScene. */
    interface IMahjongEnterScene {
    }

    /** Represents a MahjongEnterScene. */
    class MahjongEnterScene implements IMahjongEnterScene {

        /**
         * Constructs a new MahjongEnterScene.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterScene);

        /**
         * Encodes the specified MahjongEnterScene message. Does not implicitly {@link pbmsg.MahjongEnterScene.verify|verify} messages.
         * @param m MahjongEnterScene message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterScene, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterScene message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterScene
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterScene;

        /**
         * Gets the default type url for MahjongEnterScene
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterScene {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1225
        }
    }

    /** Properties of a MahjongEnterSceneAck. */
    interface IMahjongEnterSceneAck {

        /** MahjongEnterSceneAck roomUid */
        roomUid?: (string|null);

        /** MahjongEnterSceneAck cost */
        cost?: (number|null);

        /** MahjongEnterSceneAck state */
        state?: (pbmsg.MahjongEnterSceneAck.EState|null);

        /** MahjongEnterSceneAck isGuided */
        isGuided?: (boolean|null);

        /** MahjongEnterSceneAck hasGameOver */
        hasGameOver?: (boolean|null);

        /** MahjongEnterSceneAck gameOverInfo */
        gameOverInfo?: (pbmsg.IMahjongGameOver|null);
    }

    /** Represents a MahjongEnterSceneAck. */
    class MahjongEnterSceneAck implements IMahjongEnterSceneAck {

        /**
         * Constructs a new MahjongEnterSceneAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongEnterSceneAck);

        /** MahjongEnterSceneAck roomUid. */
        public roomUid: string;

        /** MahjongEnterSceneAck cost. */
        public cost: number;

        /** MahjongEnterSceneAck state. */
        public state: pbmsg.MahjongEnterSceneAck.EState;

        /** MahjongEnterSceneAck isGuided. */
        public isGuided: boolean;

        /** MahjongEnterSceneAck hasGameOver. */
        public hasGameOver: boolean;

        /** MahjongEnterSceneAck gameOverInfo. */
        public gameOverInfo?: (pbmsg.IMahjongGameOver|null);

        /**
         * Encodes the specified MahjongEnterSceneAck message. Does not implicitly {@link pbmsg.MahjongEnterSceneAck.verify|verify} messages.
         * @param m MahjongEnterSceneAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongEnterSceneAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongEnterSceneAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongEnterSceneAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongEnterSceneAck;

        /**
         * Gets the default type url for MahjongEnterSceneAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongEnterSceneAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1226
        }

        /** EState enum. */
        enum EState {
            Default = 0,
            Matching = 1,
            InRoom = 2
        }
    }

    /** Properties of a MahjongOperateSync. */
    interface IMahjongOperateSync {

        /** MahjongOperateSync operateUserId */
        operateUserId?: (string|null);

        /** MahjongOperateSync targetUserId */
        targetUserId?: (string|null);

        /** MahjongOperateSync block */
        block?: (number|null);

        /** MahjongOperateSync operate */
        operate?: (pbmsg.MahjongOperateSync.EOperate|null);
    }

    /** Represents a MahjongOperateSync. */
    class MahjongOperateSync implements IMahjongOperateSync {

        /**
         * Constructs a new MahjongOperateSync.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongOperateSync);

        /** MahjongOperateSync operateUserId. */
        public operateUserId: string;

        /** MahjongOperateSync targetUserId. */
        public targetUserId: string;

        /** MahjongOperateSync block. */
        public block: number;

        /** MahjongOperateSync operate. */
        public operate: pbmsg.MahjongOperateSync.EOperate;

        /**
         * Encodes the specified MahjongOperateSync message. Does not implicitly {@link pbmsg.MahjongOperateSync.verify|verify} messages.
         * @param m MahjongOperateSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongOperateSync, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongOperateSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongOperateSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongOperateSync;

        /**
         * Gets the default type url for MahjongOperateSync
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongOperateSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1227
        }

        /** EOperate enum. */
        enum EOperate {
            Default = 0,
            Drawing = 1,
            Playing = 2,
            Penging = 3,
            Huing = 4
        }
    }

    /** Properties of a MahjongQuickChat. */
    interface IMahjongQuickChat {

        /** MahjongQuickChat chatId */
        chatId?: (number|null);
    }

    /** Represents a MahjongQuickChat. */
    class MahjongQuickChat implements IMahjongQuickChat {

        /**
         * Constructs a new MahjongQuickChat.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongQuickChat);

        /** MahjongQuickChat chatId. */
        public chatId: number;

        /**
         * Encodes the specified MahjongQuickChat message. Does not implicitly {@link pbmsg.MahjongQuickChat.verify|verify} messages.
         * @param m MahjongQuickChat message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongQuickChat, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongQuickChat message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongQuickChat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongQuickChat;

        /**
         * Gets the default type url for MahjongQuickChat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongQuickChat {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1228
        }
    }

    /** Properties of a MahjongQuickChatSync. */
    interface IMahjongQuickChatSync {

        /** MahjongQuickChatSync userId */
        userId?: (string|null);

        /** MahjongQuickChatSync chatId */
        chatId?: (number|null);
    }

    /** Represents a MahjongQuickChatSync. */
    class MahjongQuickChatSync implements IMahjongQuickChatSync {

        /**
         * Constructs a new MahjongQuickChatSync.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongQuickChatSync);

        /** MahjongQuickChatSync userId. */
        public userId: string;

        /** MahjongQuickChatSync chatId. */
        public chatId: number;

        /**
         * Encodes the specified MahjongQuickChatSync message. Does not implicitly {@link pbmsg.MahjongQuickChatSync.verify|verify} messages.
         * @param m MahjongQuickChatSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongQuickChatSync, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongQuickChatSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongQuickChatSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongQuickChatSync;

        /**
         * Gets the default type url for MahjongQuickChatSync
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongQuickChatSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1229
        }
    }

    /** Properties of a MahjongInviteChat. */
    interface IMahjongInviteChat {

        /** MahjongInviteChat roomUid */
        roomUid?: (string|null);
    }

    /** Represents a MahjongInviteChat. */
    class MahjongInviteChat implements IMahjongInviteChat {

        /**
         * Constructs a new MahjongInviteChat.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongInviteChat);

        /** MahjongInviteChat roomUid. */
        public roomUid: string;

        /**
         * Encodes the specified MahjongInviteChat message. Does not implicitly {@link pbmsg.MahjongInviteChat.verify|verify} messages.
         * @param m MahjongInviteChat message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongInviteChat, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongInviteChat message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongInviteChat
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongInviteChat;

        /**
         * Gets the default type url for MahjongInviteChat
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongInviteChat {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1230
        }
    }

    /** Properties of a MahjongInviteChatAck. */
    interface IMahjongInviteChatAck {

        /** MahjongInviteChatAck code */
        code?: (pbmsg.MahjongInviteChatAck.AckCode|null);
    }

    /** Represents a MahjongInviteChatAck. */
    class MahjongInviteChatAck implements IMahjongInviteChatAck {

        /**
         * Constructs a new MahjongInviteChatAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongInviteChatAck);

        /** MahjongInviteChatAck code. */
        public code: pbmsg.MahjongInviteChatAck.AckCode;

        /**
         * Encodes the specified MahjongInviteChatAck message. Does not implicitly {@link pbmsg.MahjongInviteChatAck.verify|verify} messages.
         * @param m MahjongInviteChatAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongInviteChatAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongInviteChatAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongInviteChatAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongInviteChatAck;

        /**
         * Gets the default type url for MahjongInviteChatAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongInviteChatAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1231
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            ChatTooFast = 2,
            NoPermission = 3,
            NoExist = 4
        }
    }

    /** Properties of a MahjongGuided. */
    interface IMahjongGuided {
    }

    /** Represents a MahjongGuided. */
    class MahjongGuided implements IMahjongGuided {

        /**
         * Constructs a new MahjongGuided.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongGuided);

        /**
         * Encodes the specified MahjongGuided message. Does not implicitly {@link pbmsg.MahjongGuided.verify|verify} messages.
         * @param m MahjongGuided message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongGuided, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGuided message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongGuided
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongGuided;

        /**
         * Gets the default type url for MahjongGuided
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongGuided {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1232
        }
    }

    /** Properties of a MahjongGuidedAck. */
    interface IMahjongGuidedAck {

        /** MahjongGuidedAck code */
        code?: (pbmsg.MahjongGuidedAck.AckCode|null);
    }

    /** Represents a MahjongGuidedAck. */
    class MahjongGuidedAck implements IMahjongGuidedAck {

        /**
         * Constructs a new MahjongGuidedAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongGuidedAck);

        /** MahjongGuidedAck code. */
        public code: pbmsg.MahjongGuidedAck.AckCode;

        /**
         * Encodes the specified MahjongGuidedAck message. Does not implicitly {@link pbmsg.MahjongGuidedAck.verify|verify} messages.
         * @param m MahjongGuidedAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongGuidedAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongGuidedAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongGuidedAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongGuidedAck;

        /**
         * Gets the default type url for MahjongGuidedAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongGuidedAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1233
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a LoginSuccessAck. */
    interface ILoginSuccessAck {

        /** LoginSuccessAck code */
        code?: (pbmsg.LoginSuccessAck.AckCode|null);
    }

    /** Represents a LoginSuccessAck. */
    class LoginSuccessAck implements ILoginSuccessAck {

        /**
         * Constructs a new LoginSuccessAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ILoginSuccessAck);

        /** LoginSuccessAck code. */
        public code: pbmsg.LoginSuccessAck.AckCode;

        /**
         * Encodes the specified LoginSuccessAck message. Does not implicitly {@link pbmsg.LoginSuccessAck.verify|verify} messages.
         * @param m LoginSuccessAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ILoginSuccessAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a LoginSuccessAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LoginSuccessAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.LoginSuccessAck;

        /**
         * Gets the default type url for LoginSuccessAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace LoginSuccessAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1234
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a MahjongCheckedSettle. */
    interface IMahjongCheckedSettle {
    }

    /** Represents a MahjongCheckedSettle. */
    class MahjongCheckedSettle implements IMahjongCheckedSettle {

        /**
         * Constructs a new MahjongCheckedSettle.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMahjongCheckedSettle);

        /**
         * Encodes the specified MahjongCheckedSettle message. Does not implicitly {@link pbmsg.MahjongCheckedSettle.verify|verify} messages.
         * @param m MahjongCheckedSettle message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMahjongCheckedSettle, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MahjongCheckedSettle message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MahjongCheckedSettle
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MahjongCheckedSettle;

        /**
         * Gets the default type url for MahjongCheckedSettle
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace MahjongCheckedSettle {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1235
        }
    }

    /** Properties of a GetPlanetGuided. */
    interface IGetPlanetGuided {
    }

    /** Represents a GetPlanetGuided. */
    class GetPlanetGuided implements IGetPlanetGuided {

        /**
         * Constructs a new GetPlanetGuided.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetPlanetGuided);

        /**
         * Encodes the specified GetPlanetGuided message. Does not implicitly {@link pbmsg.GetPlanetGuided.verify|verify} messages.
         * @param m GetPlanetGuided message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetPlanetGuided, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetPlanetGuided message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetPlanetGuided
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetPlanetGuided;

        /**
         * Gets the default type url for GetPlanetGuided
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetPlanetGuided {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1236
        }
    }

    /** Properties of a GetPlanetGuidedAck. */
    interface IGetPlanetGuidedAck {

        /** GetPlanetGuidedAck code */
        code?: (pbmsg.GetPlanetGuidedAck.AckCode|null);

        /** GetPlanetGuidedAck guideMask */
        guideMask?: (number|null);
    }

    /** Represents a GetPlanetGuidedAck. */
    class GetPlanetGuidedAck implements IGetPlanetGuidedAck {

        /**
         * Constructs a new GetPlanetGuidedAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetPlanetGuidedAck);

        /** GetPlanetGuidedAck code. */
        public code: pbmsg.GetPlanetGuidedAck.AckCode;

        /** GetPlanetGuidedAck guideMask. */
        public guideMask: number;

        /**
         * Encodes the specified GetPlanetGuidedAck message. Does not implicitly {@link pbmsg.GetPlanetGuidedAck.verify|verify} messages.
         * @param m GetPlanetGuidedAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetPlanetGuidedAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetPlanetGuidedAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetPlanetGuidedAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetPlanetGuidedAck;

        /**
         * Gets the default type url for GetPlanetGuidedAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetPlanetGuidedAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1237
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a PlanetGuided. */
    interface IPlanetGuided {

        /** PlanetGuided guideId */
        guideId?: (number|null);
    }

    /** Represents a PlanetGuided. */
    class PlanetGuided implements IPlanetGuided {

        /**
         * Constructs a new PlanetGuided.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetGuided);

        /** PlanetGuided guideId. */
        public guideId: number;

        /**
         * Encodes the specified PlanetGuided message. Does not implicitly {@link pbmsg.PlanetGuided.verify|verify} messages.
         * @param m PlanetGuided message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetGuided, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetGuided message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetGuided
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetGuided;

        /**
         * Gets the default type url for PlanetGuided
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetGuided {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1238
        }
    }

    /** Properties of a PlanetGuidedAck. */
    interface IPlanetGuidedAck {

        /** PlanetGuidedAck code */
        code?: (pbmsg.PlanetGuidedAck.AckCode|null);

        /** PlanetGuidedAck guideMask */
        guideMask?: (number|null);
    }

    /** Represents a PlanetGuidedAck. */
    class PlanetGuidedAck implements IPlanetGuidedAck {

        /**
         * Constructs a new PlanetGuidedAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetGuidedAck);

        /** PlanetGuidedAck code. */
        public code: pbmsg.PlanetGuidedAck.AckCode;

        /** PlanetGuidedAck guideMask. */
        public guideMask: number;

        /**
         * Encodes the specified PlanetGuidedAck message. Does not implicitly {@link pbmsg.PlanetGuidedAck.verify|verify} messages.
         * @param m PlanetGuidedAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetGuidedAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetGuidedAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetGuidedAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetGuidedAck;

        /**
         * Gets the default type url for PlanetGuidedAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PlanetGuidedAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1239
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a C2PS_EatGrass_GameOver. */
    interface IC2PS_EatGrass_GameOver {

        /** C2PS_EatGrass_GameOver score */
        score?: (number|null);
    }

    /** Represents a C2PS_EatGrass_GameOver. */
    class C2PS_EatGrass_GameOver implements IC2PS_EatGrass_GameOver {

        /**
         * Constructs a new C2PS_EatGrass_GameOver.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_EatGrass_GameOver);

        /** C2PS_EatGrass_GameOver score. */
        public score: number;

        /**
         * Encodes the specified C2PS_EatGrass_GameOver message. Does not implicitly {@link pbmsg.C2PS_EatGrass_GameOver.verify|verify} messages.
         * @param m C2PS_EatGrass_GameOver message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_EatGrass_GameOver, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_EatGrass_GameOver message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_EatGrass_GameOver
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_EatGrass_GameOver;

        /**
         * Gets the default type url for C2PS_EatGrass_GameOver
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_EatGrass_GameOver {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1251
        }
    }

    /** Properties of a C2PS_EatGrass_GameOverAck. */
    interface IC2PS_EatGrass_GameOverAck {

        /** C2PS_EatGrass_GameOverAck code */
        code?: (pbmsg.C2PS_EatGrass_GameOverAck.AckCode|null);
    }

    /** Represents a C2PS_EatGrass_GameOverAck. */
    class C2PS_EatGrass_GameOverAck implements IC2PS_EatGrass_GameOverAck {

        /**
         * Constructs a new C2PS_EatGrass_GameOverAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_EatGrass_GameOverAck);

        /** C2PS_EatGrass_GameOverAck code. */
        public code: pbmsg.C2PS_EatGrass_GameOverAck.AckCode;

        /**
         * Encodes the specified C2PS_EatGrass_GameOverAck message. Does not implicitly {@link pbmsg.C2PS_EatGrass_GameOverAck.verify|verify} messages.
         * @param m C2PS_EatGrass_GameOverAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_EatGrass_GameOverAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_EatGrass_GameOverAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_EatGrass_GameOverAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_EatGrass_GameOverAck;

        /**
         * Gets the default type url for C2PS_EatGrass_GameOverAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_EatGrass_GameOverAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1252
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            InvalidTime = 2,
            InvalidScore = 3
        }
    }

    /** Properties of a C2PS_EatGrass_RoomInfo. */
    interface IC2PS_EatGrass_RoomInfo {
    }

    /** Represents a C2PS_EatGrass_RoomInfo. */
    class C2PS_EatGrass_RoomInfo implements IC2PS_EatGrass_RoomInfo {

        /**
         * Constructs a new C2PS_EatGrass_RoomInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_EatGrass_RoomInfo);

        /**
         * Encodes the specified C2PS_EatGrass_RoomInfo message. Does not implicitly {@link pbmsg.C2PS_EatGrass_RoomInfo.verify|verify} messages.
         * @param m C2PS_EatGrass_RoomInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_EatGrass_RoomInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_EatGrass_RoomInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_EatGrass_RoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_EatGrass_RoomInfo;

        /**
         * Gets the default type url for C2PS_EatGrass_RoomInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_EatGrass_RoomInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1253
        }
    }

    /** Properties of a C2PS_EatGrass_RoomInfoAck. */
    interface IC2PS_EatGrass_RoomInfoAck {

        /** C2PS_EatGrass_RoomInfoAck code */
        code?: (pbmsg.C2PS_EatGrass_RoomInfoAck.AckCode|null);

        /** C2PS_EatGrass_RoomInfoAck isSettle */
        isSettle?: (boolean|null);

        /** C2PS_EatGrass_RoomInfoAck items */
        items?: (pbmsg.IItem[]|null);

        /** C2PS_EatGrass_RoomInfoAck players */
        players?: (pbmsg.IMatchRoomInfo[]|null);

        /** C2PS_EatGrass_RoomInfoAck roomId */
        roomId?: (string|null);

        /** C2PS_EatGrass_RoomInfoAck historyMaxScore */
        historyMaxScore?: (number|null);
    }

    /** Represents a C2PS_EatGrass_RoomInfoAck. */
    class C2PS_EatGrass_RoomInfoAck implements IC2PS_EatGrass_RoomInfoAck {

        /**
         * Constructs a new C2PS_EatGrass_RoomInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_EatGrass_RoomInfoAck);

        /** C2PS_EatGrass_RoomInfoAck code. */
        public code: pbmsg.C2PS_EatGrass_RoomInfoAck.AckCode;

        /** C2PS_EatGrass_RoomInfoAck isSettle. */
        public isSettle: boolean;

        /** C2PS_EatGrass_RoomInfoAck items. */
        public items: pbmsg.IItem[];

        /** C2PS_EatGrass_RoomInfoAck players. */
        public players: pbmsg.IMatchRoomInfo[];

        /** C2PS_EatGrass_RoomInfoAck roomId. */
        public roomId: string;

        /** C2PS_EatGrass_RoomInfoAck historyMaxScore. */
        public historyMaxScore: number;

        /**
         * Encodes the specified C2PS_EatGrass_RoomInfoAck message. Does not implicitly {@link pbmsg.C2PS_EatGrass_RoomInfoAck.verify|verify} messages.
         * @param m C2PS_EatGrass_RoomInfoAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_EatGrass_RoomInfoAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_EatGrass_RoomInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_EatGrass_RoomInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_EatGrass_RoomInfoAck;

        /**
         * Gets the default type url for C2PS_EatGrass_RoomInfoAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_EatGrass_RoomInfoAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1254
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a MatchRoomInfo. */
    interface IMatchRoomInfo {

        /** MatchRoomInfo userId */
        userId?: (string|null);

        /** MatchRoomInfo avatar */
        avatar?: (string|null);

        /** MatchRoomInfo name */
        name?: (string|null);

        /** MatchRoomInfo skin */
        skin?: (number|null);

        /** MatchRoomInfo area */
        area?: (number|null);

        /** MatchRoomInfo reachTime */
        reachTime?: (number|null);

        /** MatchRoomInfo maxScore */
        maxScore?: (number|null);

        /** MatchRoomInfo adCode */
        adCode?: (string|null);
    }

    /** Represents a MatchRoomInfo. */
    class MatchRoomInfo implements IMatchRoomInfo {

        /**
         * Constructs a new MatchRoomInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IMatchRoomInfo);

        /** MatchRoomInfo userId. */
        public userId: string;

        /** MatchRoomInfo avatar. */
        public avatar: string;

        /** MatchRoomInfo name. */
        public name: string;

        /** MatchRoomInfo skin. */
        public skin: number;

        /** MatchRoomInfo area. */
        public area: number;

        /** MatchRoomInfo reachTime. */
        public reachTime: number;

        /** MatchRoomInfo maxScore. */
        public maxScore: number;

        /** MatchRoomInfo adCode. */
        public adCode: string;

        /**
         * Encodes the specified MatchRoomInfo message. Does not implicitly {@link pbmsg.MatchRoomInfo.verify|verify} messages.
         * @param m MatchRoomInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IMatchRoomInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a MatchRoomInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MatchRoomInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.MatchRoomInfo;

        /**
         * Gets the default type url for MatchRoomInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a C2PS_PlanetGameCost. */
    interface IC2PS_PlanetGameCost {
    }

    /** Represents a C2PS_PlanetGameCost. */
    class C2PS_PlanetGameCost implements IC2PS_PlanetGameCost {

        /**
         * Constructs a new C2PS_PlanetGameCost.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetGameCost);

        /**
         * Encodes the specified C2PS_PlanetGameCost message. Does not implicitly {@link pbmsg.C2PS_PlanetGameCost.verify|verify} messages.
         * @param m C2PS_PlanetGameCost message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetGameCost, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetGameCost message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetGameCost
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetGameCost;

        /**
         * Gets the default type url for C2PS_PlanetGameCost
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetGameCost {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1255
        }
    }

    /** Properties of a PS2C_PlanetGameCost. */
    interface IPS2C_PlanetGameCost {

        /** PS2C_PlanetGameCost eatGrassCost */
        eatGrassCost?: (number|null);
    }

    /** Represents a PS2C_PlanetGameCost. */
    class PS2C_PlanetGameCost implements IPS2C_PlanetGameCost {

        /**
         * Constructs a new PS2C_PlanetGameCost.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetGameCost);

        /** PS2C_PlanetGameCost eatGrassCost. */
        public eatGrassCost: number;

        /**
         * Encodes the specified PS2C_PlanetGameCost message. Does not implicitly {@link pbmsg.PS2C_PlanetGameCost.verify|verify} messages.
         * @param m PS2C_PlanetGameCost message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetGameCost, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetGameCost message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetGameCost
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetGameCost;

        /**
         * Gets the default type url for PS2C_PlanetGameCost
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetGameCost {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1256
        }
    }

    /** Properties of a C2PS_PlanetDressUpInfo. */
    interface IC2PS_PlanetDressUpInfo {
    }

    /** Represents a C2PS_PlanetDressUpInfo. */
    class C2PS_PlanetDressUpInfo implements IC2PS_PlanetDressUpInfo {

        /**
         * Constructs a new C2PS_PlanetDressUpInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetDressUpInfo);

        /**
         * Encodes the specified C2PS_PlanetDressUpInfo message. Does not implicitly {@link pbmsg.C2PS_PlanetDressUpInfo.verify|verify} messages.
         * @param m C2PS_PlanetDressUpInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetDressUpInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetDressUpInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetDressUpInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetDressUpInfo;

        /**
         * Gets the default type url for C2PS_PlanetDressUpInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetDressUpInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1257
        }
    }

    /** EPlanetFurnitureType enum. */
    enum EPlanetFurnitureType {
        DefaultFurniture = 0,
        Table = 1,
        Ornaments = 2,
        Floor = 3
    }

    /** Properties of a PlanetFurniture. */
    interface IPlanetFurniture {

        /** PlanetFurniture id */
        id?: (number|null);

        /** PlanetFurniture type */
        type?: (pbmsg.EPlanetFurnitureType|null);

        /** PlanetFurniture createTime */
        createTime?: (number|null);
    }

    /** Represents a PlanetFurniture. */
    class PlanetFurniture implements IPlanetFurniture {

        /**
         * Constructs a new PlanetFurniture.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetFurniture);

        /** PlanetFurniture id. */
        public id: number;

        /** PlanetFurniture type. */
        public type: pbmsg.EPlanetFurnitureType;

        /** PlanetFurniture createTime. */
        public createTime: number;

        /**
         * Encodes the specified PlanetFurniture message. Does not implicitly {@link pbmsg.PlanetFurniture.verify|verify} messages.
         * @param m PlanetFurniture message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetFurniture, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetFurniture message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetFurniture
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetFurniture;

        /**
         * Gets the default type url for PlanetFurniture
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlanetDressUpPos. */
    interface IPlanetDressUpPos {

        /** PlanetDressUpPos id */
        id?: (number|null);

        /** PlanetDressUpPos type */
        type?: (pbmsg.EPlanetFurnitureType|null);

        /** PlanetDressUpPos furniture */
        furniture?: (pbmsg.IPlanetFurniture|null);
    }

    /** Represents a PlanetDressUpPos. */
    class PlanetDressUpPos implements IPlanetDressUpPos {

        /**
         * Constructs a new PlanetDressUpPos.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetDressUpPos);

        /** PlanetDressUpPos id. */
        public id: number;

        /** PlanetDressUpPos type. */
        public type: pbmsg.EPlanetFurnitureType;

        /** PlanetDressUpPos furniture. */
        public furniture?: (pbmsg.IPlanetFurniture|null);

        /**
         * Encodes the specified PlanetDressUpPos message. Does not implicitly {@link pbmsg.PlanetDressUpPos.verify|verify} messages.
         * @param m PlanetDressUpPos message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetDressUpPos, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetDressUpPos message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetDressUpPos
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetDressUpPos;

        /**
         * Gets the default type url for PlanetDressUpPos
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PS2C_PlanetDressUpInfoAck. */
    interface IPS2C_PlanetDressUpInfoAck {

        /** PS2C_PlanetDressUpInfoAck code */
        code?: (pbmsg.PS2C_PlanetDressUpInfoAck.AckCode|null);

        /** PS2C_PlanetDressUpInfoAck eventConfirmTime */
        eventConfirmTime?: (number|null);

        /** PS2C_PlanetDressUpInfoAck donateBoxInfo */
        donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);

        /** PS2C_PlanetDressUpInfoAck posInfo */
        posInfo?: (pbmsg.IPlanetDressUpPos[]|null);

        /** PS2C_PlanetDressUpInfoAck furnitureInfo */
        furnitureInfo?: (pbmsg.IPlanetFurniture[]|null);
    }

    /** Represents a PS2C_PlanetDressUpInfoAck. */
    class PS2C_PlanetDressUpInfoAck implements IPS2C_PlanetDressUpInfoAck {

        /**
         * Constructs a new PS2C_PlanetDressUpInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetDressUpInfoAck);

        /** PS2C_PlanetDressUpInfoAck code. */
        public code: pbmsg.PS2C_PlanetDressUpInfoAck.AckCode;

        /** PS2C_PlanetDressUpInfoAck eventConfirmTime. */
        public eventConfirmTime: number;

        /** PS2C_PlanetDressUpInfoAck donateBoxInfo. */
        public donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);

        /** PS2C_PlanetDressUpInfoAck posInfo. */
        public posInfo: pbmsg.IPlanetDressUpPos[];

        /** PS2C_PlanetDressUpInfoAck furnitureInfo. */
        public furnitureInfo: pbmsg.IPlanetFurniture[];

        /**
         * Encodes the specified PS2C_PlanetDressUpInfoAck message. Does not implicitly {@link pbmsg.PS2C_PlanetDressUpInfoAck.verify|verify} messages.
         * @param m PS2C_PlanetDressUpInfoAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetDressUpInfoAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetDressUpInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetDressUpInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetDressUpInfoAck;

        /**
         * Gets the default type url for PS2C_PlanetDressUpInfoAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetDressUpInfoAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1258
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_PlanetDressUp. */
    interface IC2PS_PlanetDressUp {

        /** C2PS_PlanetDressUp posInfos */
        posInfos?: (pbmsg.IPlanetDressUpPos[]|null);
    }

    /** Represents a C2PS_PlanetDressUp. */
    class C2PS_PlanetDressUp implements IC2PS_PlanetDressUp {

        /**
         * Constructs a new C2PS_PlanetDressUp.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetDressUp);

        /** C2PS_PlanetDressUp posInfos. */
        public posInfos: pbmsg.IPlanetDressUpPos[];

        /**
         * Encodes the specified C2PS_PlanetDressUp message. Does not implicitly {@link pbmsg.C2PS_PlanetDressUp.verify|verify} messages.
         * @param m C2PS_PlanetDressUp message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetDressUp, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetDressUp message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetDressUp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetDressUp;

        /**
         * Gets the default type url for C2PS_PlanetDressUp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetDressUp {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1259
        }
    }

    /** Properties of a PS2C_PlanetDressUpAck. */
    interface IPS2C_PlanetDressUpAck {

        /** PS2C_PlanetDressUpAck code */
        code?: (pbmsg.PS2C_PlanetDressUpAck.AckCode|null);

        /** PS2C_PlanetDressUpAck posInfos */
        posInfos?: (pbmsg.IPlanetDressUpPos[]|null);
    }

    /** Represents a PS2C_PlanetDressUpAck. */
    class PS2C_PlanetDressUpAck implements IPS2C_PlanetDressUpAck {

        /**
         * Constructs a new PS2C_PlanetDressUpAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetDressUpAck);

        /** PS2C_PlanetDressUpAck code. */
        public code: pbmsg.PS2C_PlanetDressUpAck.AckCode;

        /** PS2C_PlanetDressUpAck posInfos. */
        public posInfos: pbmsg.IPlanetDressUpPos[];

        /**
         * Encodes the specified PS2C_PlanetDressUpAck message. Does not implicitly {@link pbmsg.PS2C_PlanetDressUpAck.verify|verify} messages.
         * @param m PS2C_PlanetDressUpAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetDressUpAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetDressUpAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetDressUpAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetDressUpAck;

        /**
         * Gets the default type url for PS2C_PlanetDressUpAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetDressUpAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1260
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a PlanetDonation. */
    interface IPlanetDonation {

        /** PlanetDonation userId */
        userId?: (string|null);

        /** PlanetDonation donation */
        donation?: (number|null);

        /** PlanetDonation donateTime */
        donateTime?: (number|null);
    }

    /** Represents a PlanetDonation. */
    class PlanetDonation implements IPlanetDonation {

        /**
         * Constructs a new PlanetDonation.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetDonation);

        /** PlanetDonation userId. */
        public userId: string;

        /** PlanetDonation donation. */
        public donation: number;

        /** PlanetDonation donateTime. */
        public donateTime: number;

        /**
         * Encodes the specified PlanetDonation message. Does not implicitly {@link pbmsg.PlanetDonation.verify|verify} messages.
         * @param m PlanetDonation message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetDonation, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetDonation message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetDonation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetDonation;

        /**
         * Gets the default type url for PlanetDonation
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PlanetDressUpDonateBoxInfo. */
    interface IPlanetDressUpDonateBoxInfo {

        /** PlanetDressUpDonateBoxInfo oldFurnitureId */
        oldFurnitureId?: (number|null);

        /** PlanetDressUpDonateBoxInfo currFurnitureId */
        currFurnitureId?: (number|null);

        /** PlanetDressUpDonateBoxInfo currDonation */
        currDonation?: (number|null);

        /** PlanetDressUpDonateBoxInfo targetDonation */
        targetDonation?: (number|null);

        /** PlanetDressUpDonateBoxInfo coolingPeriod */
        coolingPeriod?: (number|null);

        /** PlanetDressUpDonateBoxInfo dailyLimitDonation */
        dailyLimitDonation?: (number|null);

        /** PlanetDressUpDonateBoxInfo donations */
        donations?: (pbmsg.IPlanetDonation[]|null);
    }

    /** Represents a PlanetDressUpDonateBoxInfo. */
    class PlanetDressUpDonateBoxInfo implements IPlanetDressUpDonateBoxInfo {

        /**
         * Constructs a new PlanetDressUpDonateBoxInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetDressUpDonateBoxInfo);

        /** PlanetDressUpDonateBoxInfo oldFurnitureId. */
        public oldFurnitureId: number;

        /** PlanetDressUpDonateBoxInfo currFurnitureId. */
        public currFurnitureId: number;

        /** PlanetDressUpDonateBoxInfo currDonation. */
        public currDonation: number;

        /** PlanetDressUpDonateBoxInfo targetDonation. */
        public targetDonation: number;

        /** PlanetDressUpDonateBoxInfo coolingPeriod. */
        public coolingPeriod: number;

        /** PlanetDressUpDonateBoxInfo dailyLimitDonation. */
        public dailyLimitDonation: number;

        /** PlanetDressUpDonateBoxInfo donations. */
        public donations: pbmsg.IPlanetDonation[];

        /**
         * Encodes the specified PlanetDressUpDonateBoxInfo message. Does not implicitly {@link pbmsg.PlanetDressUpDonateBoxInfo.verify|verify} messages.
         * @param m PlanetDressUpDonateBoxInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetDressUpDonateBoxInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetDressUpDonateBoxInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetDressUpDonateBoxInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetDressUpDonateBoxInfo;

        /**
         * Gets the default type url for PlanetDressUpDonateBoxInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a C2PS_PlanetDressUpDonateBox. */
    interface IC2PS_PlanetDressUpDonateBox {
    }

    /** Represents a C2PS_PlanetDressUpDonateBox. */
    class C2PS_PlanetDressUpDonateBox implements IC2PS_PlanetDressUpDonateBox {

        /**
         * Constructs a new C2PS_PlanetDressUpDonateBox.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetDressUpDonateBox);

        /**
         * Encodes the specified C2PS_PlanetDressUpDonateBox message. Does not implicitly {@link pbmsg.C2PS_PlanetDressUpDonateBox.verify|verify} messages.
         * @param m C2PS_PlanetDressUpDonateBox message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetDressUpDonateBox, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetDressUpDonateBox message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetDressUpDonateBox
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetDressUpDonateBox;

        /**
         * Gets the default type url for C2PS_PlanetDressUpDonateBox
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetDressUpDonateBox {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1261
        }
    }

    /** Properties of a PS2C_PlanetDressUpDonateBoxAck. */
    interface IPS2C_PlanetDressUpDonateBoxAck {

        /** PS2C_PlanetDressUpDonateBoxAck code */
        code?: (pbmsg.PS2C_PlanetDressUpDonateBoxAck.AckCode|null);

        /** PS2C_PlanetDressUpDonateBoxAck selfDailyDonation */
        selfDailyDonation?: (number|null);

        /** PS2C_PlanetDressUpDonateBoxAck donateBoxInfo */
        donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);
    }

    /** Represents a PS2C_PlanetDressUpDonateBoxAck. */
    class PS2C_PlanetDressUpDonateBoxAck implements IPS2C_PlanetDressUpDonateBoxAck {

        /**
         * Constructs a new PS2C_PlanetDressUpDonateBoxAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetDressUpDonateBoxAck);

        /** PS2C_PlanetDressUpDonateBoxAck code. */
        public code: pbmsg.PS2C_PlanetDressUpDonateBoxAck.AckCode;

        /** PS2C_PlanetDressUpDonateBoxAck selfDailyDonation. */
        public selfDailyDonation: number;

        /** PS2C_PlanetDressUpDonateBoxAck donateBoxInfo. */
        public donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);

        /**
         * Encodes the specified PS2C_PlanetDressUpDonateBoxAck message. Does not implicitly {@link pbmsg.PS2C_PlanetDressUpDonateBoxAck.verify|verify} messages.
         * @param m PS2C_PlanetDressUpDonateBoxAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetDressUpDonateBoxAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetDressUpDonateBoxAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetDressUpDonateBoxAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetDressUpDonateBoxAck;

        /**
         * Gets the default type url for PS2C_PlanetDressUpDonateBoxAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetDressUpDonateBoxAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1262
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_PlanetDressUpDonate. */
    interface IC2PS_PlanetDressUpDonate {

        /** C2PS_PlanetDressUpDonate coin */
        coin?: (number|null);
    }

    /** Represents a C2PS_PlanetDressUpDonate. */
    class C2PS_PlanetDressUpDonate implements IC2PS_PlanetDressUpDonate {

        /**
         * Constructs a new C2PS_PlanetDressUpDonate.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetDressUpDonate);

        /** C2PS_PlanetDressUpDonate coin. */
        public coin: number;

        /**
         * Encodes the specified C2PS_PlanetDressUpDonate message. Does not implicitly {@link pbmsg.C2PS_PlanetDressUpDonate.verify|verify} messages.
         * @param m C2PS_PlanetDressUpDonate message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetDressUpDonate, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetDressUpDonate message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetDressUpDonate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetDressUpDonate;

        /**
         * Gets the default type url for C2PS_PlanetDressUpDonate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetDressUpDonate {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1263
        }
    }

    /** Properties of a PS2C_PlanetDressUpDonateAck. */
    interface IPS2C_PlanetDressUpDonateAck {

        /** PS2C_PlanetDressUpDonateAck code */
        code?: (pbmsg.PS2C_PlanetDressUpDonateAck.AckCode|null);

        /** PS2C_PlanetDressUpDonateAck obtainFurnitureId */
        obtainFurnitureId?: (number|null);

        /** PS2C_PlanetDressUpDonateAck selfDailyDonation */
        selfDailyDonation?: (number|null);

        /** PS2C_PlanetDressUpDonateAck donateUid */
        donateUid?: (string|null);

        /** PS2C_PlanetDressUpDonateAck donateBoxInfo */
        donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);
    }

    /** Represents a PS2C_PlanetDressUpDonateAck. */
    class PS2C_PlanetDressUpDonateAck implements IPS2C_PlanetDressUpDonateAck {

        /**
         * Constructs a new PS2C_PlanetDressUpDonateAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetDressUpDonateAck);

        /** PS2C_PlanetDressUpDonateAck code. */
        public code: pbmsg.PS2C_PlanetDressUpDonateAck.AckCode;

        /** PS2C_PlanetDressUpDonateAck obtainFurnitureId. */
        public obtainFurnitureId: number;

        /** PS2C_PlanetDressUpDonateAck selfDailyDonation. */
        public selfDailyDonation: number;

        /** PS2C_PlanetDressUpDonateAck donateUid. */
        public donateUid: string;

        /** PS2C_PlanetDressUpDonateAck donateBoxInfo. */
        public donateBoxInfo?: (pbmsg.IPlanetDressUpDonateBoxInfo|null);

        /**
         * Encodes the specified PS2C_PlanetDressUpDonateAck message. Does not implicitly {@link pbmsg.PS2C_PlanetDressUpDonateAck.verify|verify} messages.
         * @param m PS2C_PlanetDressUpDonateAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetDressUpDonateAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetDressUpDonateAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetDressUpDonateAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetDressUpDonateAck;

        /**
         * Gets the default type url for PS2C_PlanetDressUpDonateAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetDressUpDonateAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1264
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            FullFurniture = 2,
            NotEnoughCoin = 3,
            DailyDonateLimit = 4,
            CoolingPeriod = 5
        }
    }

    /** EPlanetDonationRankType enum. */
    enum EPlanetDonationRankType {
        Day = 0,
        Week = 1,
        Total = 2
    }

    /** Properties of a C2PS_PlanetDonationRank. */
    interface IC2PS_PlanetDonationRank {

        /** C2PS_PlanetDonationRank rankType */
        rankType?: (pbmsg.EPlanetDonationRankType|null);
    }

    /** Represents a C2PS_PlanetDonationRank. */
    class C2PS_PlanetDonationRank implements IC2PS_PlanetDonationRank {

        /**
         * Constructs a new C2PS_PlanetDonationRank.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetDonationRank);

        /** C2PS_PlanetDonationRank rankType. */
        public rankType: pbmsg.EPlanetDonationRankType;

        /**
         * Encodes the specified C2PS_PlanetDonationRank message. Does not implicitly {@link pbmsg.C2PS_PlanetDonationRank.verify|verify} messages.
         * @param m C2PS_PlanetDonationRank message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetDonationRank, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetDonationRank message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetDonationRank
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetDonationRank;

        /**
         * Gets the default type url for C2PS_PlanetDonationRank
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetDonationRank {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1265
        }
    }

    /** Properties of a PS2C_PlanetDonationRankAck. */
    interface IPS2C_PlanetDonationRankAck {

        /** PS2C_PlanetDonationRankAck code */
        code?: (pbmsg.PS2C_PlanetDonationRankAck.AckCode|null);

        /** PS2C_PlanetDonationRankAck rankType */
        rankType?: (pbmsg.EPlanetDonationRankType|null);

        /** PS2C_PlanetDonationRankAck donationScale */
        donationScale?: (number|null);

        /** PS2C_PlanetDonationRankAck donations */
        donations?: (pbmsg.IPlanetDonation[]|null);
    }

    /** Represents a PS2C_PlanetDonationRankAck. */
    class PS2C_PlanetDonationRankAck implements IPS2C_PlanetDonationRankAck {

        /**
         * Constructs a new PS2C_PlanetDonationRankAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetDonationRankAck);

        /** PS2C_PlanetDonationRankAck code. */
        public code: pbmsg.PS2C_PlanetDonationRankAck.AckCode;

        /** PS2C_PlanetDonationRankAck rankType. */
        public rankType: pbmsg.EPlanetDonationRankType;

        /** PS2C_PlanetDonationRankAck donationScale. */
        public donationScale: number;

        /** PS2C_PlanetDonationRankAck donations. */
        public donations: pbmsg.IPlanetDonation[];

        /**
         * Encodes the specified PS2C_PlanetDonationRankAck message. Does not implicitly {@link pbmsg.PS2C_PlanetDonationRankAck.verify|verify} messages.
         * @param m PS2C_PlanetDonationRankAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetDonationRankAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetDonationRankAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetDonationRankAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetDonationRankAck;

        /**
         * Gets the default type url for PS2C_PlanetDonationRankAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetDonationRankAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1266
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_PlanetEventConfirm. */
    interface IC2PS_PlanetEventConfirm {
    }

    /** Represents a C2PS_PlanetEventConfirm. */
    class C2PS_PlanetEventConfirm implements IC2PS_PlanetEventConfirm {

        /**
         * Constructs a new C2PS_PlanetEventConfirm.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetEventConfirm);

        /**
         * Encodes the specified C2PS_PlanetEventConfirm message. Does not implicitly {@link pbmsg.C2PS_PlanetEventConfirm.verify|verify} messages.
         * @param m C2PS_PlanetEventConfirm message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetEventConfirm, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetEventConfirm message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetEventConfirm
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetEventConfirm;

        /**
         * Gets the default type url for C2PS_PlanetEventConfirm
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetEventConfirm {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1267
        }
    }

    /** Properties of a PS2C_PlanetEventConfirmAck. */
    interface IPS2C_PlanetEventConfirmAck {

        /** PS2C_PlanetEventConfirmAck code */
        code?: (pbmsg.PS2C_PlanetEventConfirmAck.AckCode|null);

        /** PS2C_PlanetEventConfirmAck eventConfirmTime */
        eventConfirmTime?: (number|null);
    }

    /** Represents a PS2C_PlanetEventConfirmAck. */
    class PS2C_PlanetEventConfirmAck implements IPS2C_PlanetEventConfirmAck {

        /**
         * Constructs a new PS2C_PlanetEventConfirmAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetEventConfirmAck);

        /** PS2C_PlanetEventConfirmAck code. */
        public code: pbmsg.PS2C_PlanetEventConfirmAck.AckCode;

        /** PS2C_PlanetEventConfirmAck eventConfirmTime. */
        public eventConfirmTime: number;

        /**
         * Encodes the specified PS2C_PlanetEventConfirmAck message. Does not implicitly {@link pbmsg.PS2C_PlanetEventConfirmAck.verify|verify} messages.
         * @param m PS2C_PlanetEventConfirmAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetEventConfirmAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetEventConfirmAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetEventConfirmAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetEventConfirmAck;

        /**
         * Gets the default type url for PS2C_PlanetEventConfirmAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetEventConfirmAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1268
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_GetMemberMissionInfo. */
    interface IC2PS_GetMemberMissionInfo {
    }

    /** Represents a C2PS_GetMemberMissionInfo. */
    class C2PS_GetMemberMissionInfo implements IC2PS_GetMemberMissionInfo {

        /**
         * Constructs a new C2PS_GetMemberMissionInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_GetMemberMissionInfo);

        /**
         * Encodes the specified C2PS_GetMemberMissionInfo message. Does not implicitly {@link pbmsg.C2PS_GetMemberMissionInfo.verify|verify} messages.
         * @param m C2PS_GetMemberMissionInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_GetMemberMissionInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_GetMemberMissionInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_GetMemberMissionInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_GetMemberMissionInfo;

        /**
         * Gets the default type url for C2PS_GetMemberMissionInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_GetMemberMissionInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1269
        }
    }

    /** Properties of a PS2C_GetMemberMissionInfo_Ack. */
    interface IPS2C_GetMemberMissionInfo_Ack {

        /** PS2C_GetMemberMissionInfo_Ack code */
        code?: (pbmsg.PS2C_GetMemberMissionInfo_Ack.AckCode|null);

        /** PS2C_GetMemberMissionInfo_Ack totalStar */
        totalStar?: (number|null);

        /** PS2C_GetMemberMissionInfo_Ack redeemedList */
        redeemedList?: (number[]|null);

        /** PS2C_GetMemberMissionInfo_Ack missions */
        missions?: (pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionInfo[]|null);

        /** PS2C_GetMemberMissionInfo_Ack boxes */
        boxes?: (pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionBoxInfo[]|null);
    }

    /** Represents a PS2C_GetMemberMissionInfo_Ack. */
    class PS2C_GetMemberMissionInfo_Ack implements IPS2C_GetMemberMissionInfo_Ack {

        /**
         * Constructs a new PS2C_GetMemberMissionInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_GetMemberMissionInfo_Ack);

        /** PS2C_GetMemberMissionInfo_Ack code. */
        public code: pbmsg.PS2C_GetMemberMissionInfo_Ack.AckCode;

        /** PS2C_GetMemberMissionInfo_Ack totalStar. */
        public totalStar: number;

        /** PS2C_GetMemberMissionInfo_Ack redeemedList. */
        public redeemedList: number[];

        /** PS2C_GetMemberMissionInfo_Ack missions. */
        public missions: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionInfo[];

        /** PS2C_GetMemberMissionInfo_Ack boxes. */
        public boxes: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionBoxInfo[];

        /**
         * Encodes the specified PS2C_GetMemberMissionInfo_Ack message. Does not implicitly {@link pbmsg.PS2C_GetMemberMissionInfo_Ack.verify|verify} messages.
         * @param m PS2C_GetMemberMissionInfo_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_GetMemberMissionInfo_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_GetMemberMissionInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetMemberMissionInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetMemberMissionInfo_Ack;

        /**
         * Gets the default type url for PS2C_GetMemberMissionInfo_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_GetMemberMissionInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1270
        }

        /** Properties of a MissionInfo. */
        interface IMissionInfo {

            /** MissionInfo missionId */
            missionId?: (number|null);

            /** MissionInfo process */
            process?: (number|null);

            /** MissionInfo target */
            target?: (number|null);

            /** MissionInfo type */
            type?: (number|null);

            /** MissionInfo star */
            star?: (number|null);

            /** MissionInfo exp */
            exp?: (number|null);

            /** MissionInfo contribution */
            contribution?: (number|null);

            /** MissionInfo desc */
            desc?: (string|null);

            /** MissionInfo title */
            title?: (string|null);

            /** MissionInfo tips */
            tips?: (string|null);
        }

        /** Represents a MissionInfo. */
        class MissionInfo implements IMissionInfo {

            /**
             * Constructs a new MissionInfo.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionInfo);

            /** MissionInfo missionId. */
            public missionId: number;

            /** MissionInfo process. */
            public process: number;

            /** MissionInfo target. */
            public target: number;

            /** MissionInfo type. */
            public type: number;

            /** MissionInfo star. */
            public star: number;

            /** MissionInfo exp. */
            public exp: number;

            /** MissionInfo contribution. */
            public contribution: number;

            /** MissionInfo desc. */
            public desc: string;

            /** MissionInfo title. */
            public title: string;

            /** MissionInfo tips. */
            public tips: string;

            /**
             * Encodes the specified MissionInfo message. Does not implicitly {@link pbmsg.PS2C_GetMemberMissionInfo_Ack.MissionInfo.verify|verify} messages.
             * @param m MissionInfo message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionInfo, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MissionInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetMemberMissionInfo_Ack.MissionInfo;

            /**
             * Gets the default type url for MissionInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MissionBoxInfo. */
        interface IMissionBoxInfo {

            /** MissionBoxInfo boxId */
            boxId?: (number|null);

            /** MissionBoxInfo starUnlock */
            starUnlock?: (number|null);

            /** MissionBoxInfo itemId */
            itemId?: (number|null);

            /** MissionBoxInfo itemNum */
            itemNum?: (number|null);
        }

        /** Represents a MissionBoxInfo. */
        class MissionBoxInfo implements IMissionBoxInfo {

            /**
             * Constructs a new MissionBoxInfo.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionBoxInfo);

            /** MissionBoxInfo boxId. */
            public boxId: number;

            /** MissionBoxInfo starUnlock. */
            public starUnlock: number;

            /** MissionBoxInfo itemId. */
            public itemId: number;

            /** MissionBoxInfo itemNum. */
            public itemNum: number;

            /**
             * Encodes the specified MissionBoxInfo message. Does not implicitly {@link pbmsg.PS2C_GetMemberMissionInfo_Ack.MissionBoxInfo.verify|verify} messages.
             * @param m MissionBoxInfo message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.PS2C_GetMemberMissionInfo_Ack.IMissionBoxInfo, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MissionBoxInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionBoxInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetMemberMissionInfo_Ack.MissionBoxInfo;

            /**
             * Gets the default type url for MissionBoxInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a C2PS_ClaimMemberMissionReward. */
    interface IC2PS_ClaimMemberMissionReward {

        /** C2PS_ClaimMemberMissionReward boxId */
        boxId?: (number|null);
    }

    /** Represents a C2PS_ClaimMemberMissionReward. */
    class C2PS_ClaimMemberMissionReward implements IC2PS_ClaimMemberMissionReward {

        /**
         * Constructs a new C2PS_ClaimMemberMissionReward.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_ClaimMemberMissionReward);

        /** C2PS_ClaimMemberMissionReward boxId. */
        public boxId: number;

        /**
         * Encodes the specified C2PS_ClaimMemberMissionReward message. Does not implicitly {@link pbmsg.C2PS_ClaimMemberMissionReward.verify|verify} messages.
         * @param m C2PS_ClaimMemberMissionReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_ClaimMemberMissionReward, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_ClaimMemberMissionReward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_ClaimMemberMissionReward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_ClaimMemberMissionReward;

        /**
         * Gets the default type url for C2PS_ClaimMemberMissionReward
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_ClaimMemberMissionReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1271
        }
    }

    /** Properties of a PS2C_ClaimMemberMissionReward_Ack. */
    interface IPS2C_ClaimMemberMissionReward_Ack {

        /** PS2C_ClaimMemberMissionReward_Ack code */
        code?: (pbmsg.PS2C_ClaimMemberMissionReward_Ack.AckCode|null);

        /** PS2C_ClaimMemberMissionReward_Ack boxId */
        boxId?: (number|null);

        /** PS2C_ClaimMemberMissionReward_Ack redeemedList */
        redeemedList?: (number[]|null);

        /** PS2C_ClaimMemberMissionReward_Ack items */
        items?: (pbmsg.IItem[]|null);
    }

    /** Represents a PS2C_ClaimMemberMissionReward_Ack. */
    class PS2C_ClaimMemberMissionReward_Ack implements IPS2C_ClaimMemberMissionReward_Ack {

        /**
         * Constructs a new PS2C_ClaimMemberMissionReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_ClaimMemberMissionReward_Ack);

        /** PS2C_ClaimMemberMissionReward_Ack code. */
        public code: pbmsg.PS2C_ClaimMemberMissionReward_Ack.AckCode;

        /** PS2C_ClaimMemberMissionReward_Ack boxId. */
        public boxId: number;

        /** PS2C_ClaimMemberMissionReward_Ack redeemedList. */
        public redeemedList: number[];

        /** PS2C_ClaimMemberMissionReward_Ack items. */
        public items: pbmsg.IItem[];

        /**
         * Encodes the specified PS2C_ClaimMemberMissionReward_Ack message. Does not implicitly {@link pbmsg.PS2C_ClaimMemberMissionReward_Ack.verify|verify} messages.
         * @param m PS2C_ClaimMemberMissionReward_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_ClaimMemberMissionReward_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_ClaimMemberMissionReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimMemberMissionReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_ClaimMemberMissionReward_Ack;

        /**
         * Gets the default type url for PS2C_ClaimMemberMissionReward_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_ClaimMemberMissionReward_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1272
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            LessStar = 2
        }
    }

    /** Properties of a C2PS_GetPlanetMissionInfo. */
    interface IC2PS_GetPlanetMissionInfo {
    }

    /** Represents a C2PS_GetPlanetMissionInfo. */
    class C2PS_GetPlanetMissionInfo implements IC2PS_GetPlanetMissionInfo {

        /**
         * Constructs a new C2PS_GetPlanetMissionInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_GetPlanetMissionInfo);

        /**
         * Encodes the specified C2PS_GetPlanetMissionInfo message. Does not implicitly {@link pbmsg.C2PS_GetPlanetMissionInfo.verify|verify} messages.
         * @param m C2PS_GetPlanetMissionInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_GetPlanetMissionInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_GetPlanetMissionInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_GetPlanetMissionInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_GetPlanetMissionInfo;

        /**
         * Gets the default type url for C2PS_GetPlanetMissionInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_GetPlanetMissionInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1273
        }
    }

    /** Properties of a PS2C_GetPlanetMissionInfo_Ack. */
    interface IPS2C_GetPlanetMissionInfo_Ack {

        /** PS2C_GetPlanetMissionInfo_Ack code */
        code?: (pbmsg.PS2C_GetPlanetMissionInfo_Ack.AckCode|null);

        /** PS2C_GetPlanetMissionInfo_Ack missionId */
        missionId?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack type */
        type?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack process */
        process?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack target */
        target?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack round */
        round?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack maxRound */
        maxRound?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack settledRound */
        settledRound?: (number|null);

        /** PS2C_GetPlanetMissionInfo_Ack reward */
        reward?: (pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMissionReward|null);

        /** PS2C_GetPlanetMissionInfo_Ack desc */
        desc?: (string|null);

        /** PS2C_GetPlanetMissionInfo_Ack members */
        members?: (pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMemberProcess[]|null);
    }

    /** Represents a PS2C_GetPlanetMissionInfo_Ack. */
    class PS2C_GetPlanetMissionInfo_Ack implements IPS2C_GetPlanetMissionInfo_Ack {

        /**
         * Constructs a new PS2C_GetPlanetMissionInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_GetPlanetMissionInfo_Ack);

        /** PS2C_GetPlanetMissionInfo_Ack code. */
        public code: pbmsg.PS2C_GetPlanetMissionInfo_Ack.AckCode;

        /** PS2C_GetPlanetMissionInfo_Ack missionId. */
        public missionId: number;

        /** PS2C_GetPlanetMissionInfo_Ack type. */
        public type: number;

        /** PS2C_GetPlanetMissionInfo_Ack process. */
        public process: number;

        /** PS2C_GetPlanetMissionInfo_Ack target. */
        public target: number;

        /** PS2C_GetPlanetMissionInfo_Ack round. */
        public round: number;

        /** PS2C_GetPlanetMissionInfo_Ack maxRound. */
        public maxRound: number;

        /** PS2C_GetPlanetMissionInfo_Ack settledRound. */
        public settledRound: number;

        /** PS2C_GetPlanetMissionInfo_Ack reward. */
        public reward?: (pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMissionReward|null);

        /** PS2C_GetPlanetMissionInfo_Ack desc. */
        public desc: string;

        /** PS2C_GetPlanetMissionInfo_Ack members. */
        public members: pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMemberProcess[];

        /**
         * Encodes the specified PS2C_GetPlanetMissionInfo_Ack message. Does not implicitly {@link pbmsg.PS2C_GetPlanetMissionInfo_Ack.verify|verify} messages.
         * @param m PS2C_GetPlanetMissionInfo_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_GetPlanetMissionInfo_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_GetPlanetMissionInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlanetMissionInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetPlanetMissionInfo_Ack;

        /**
         * Gets the default type url for PS2C_GetPlanetMissionInfo_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_GetPlanetMissionInfo_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1274
        }

        /** Properties of a MemberProcess. */
        interface IMemberProcess {

            /** MemberProcess uid */
            uid?: (string|null);

            /** MemberProcess process */
            process?: (number|null);
        }

        /** Represents a MemberProcess. */
        class MemberProcess implements IMemberProcess {

            /**
             * Constructs a new MemberProcess.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMemberProcess);

            /** MemberProcess uid. */
            public uid: string;

            /** MemberProcess process. */
            public process: number;

            /**
             * Encodes the specified MemberProcess message. Does not implicitly {@link pbmsg.PS2C_GetPlanetMissionInfo_Ack.MemberProcess.verify|verify} messages.
             * @param m MemberProcess message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMemberProcess, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MemberProcess message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MemberProcess
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetPlanetMissionInfo_Ack.MemberProcess;

            /**
             * Gets the default type url for MemberProcess
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MissionReward. */
        interface IMissionReward {

            /** MissionReward exp */
            exp?: (number|null);

            /** MissionReward furnitureVoucher */
            furnitureVoucher?: (number|null);

            /** MissionReward contribution */
            contribution?: (number|null);
        }

        /** Represents a MissionReward. */
        class MissionReward implements IMissionReward {

            /**
             * Constructs a new MissionReward.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMissionReward);

            /** MissionReward exp. */
            public exp: number;

            /** MissionReward furnitureVoucher. */
            public furnitureVoucher: number;

            /** MissionReward contribution. */
            public contribution: number;

            /**
             * Encodes the specified MissionReward message. Does not implicitly {@link pbmsg.PS2C_GetPlanetMissionInfo_Ack.MissionReward.verify|verify} messages.
             * @param m MissionReward message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.PS2C_GetPlanetMissionInfo_Ack.IMissionReward, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MissionReward message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionReward
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetPlanetMissionInfo_Ack.MissionReward;

            /**
             * Gets the default type url for MissionReward
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoMission = 2
        }
    }

    /** Properties of a C2PS_PlanetMissionSettleRound. */
    interface IC2PS_PlanetMissionSettleRound {

        /** C2PS_PlanetMissionSettleRound settledRound */
        settledRound?: (number|null);
    }

    /** Represents a C2PS_PlanetMissionSettleRound. */
    class C2PS_PlanetMissionSettleRound implements IC2PS_PlanetMissionSettleRound {

        /**
         * Constructs a new C2PS_PlanetMissionSettleRound.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetMissionSettleRound);

        /** C2PS_PlanetMissionSettleRound settledRound. */
        public settledRound: number;

        /**
         * Encodes the specified C2PS_PlanetMissionSettleRound message. Does not implicitly {@link pbmsg.C2PS_PlanetMissionSettleRound.verify|verify} messages.
         * @param m C2PS_PlanetMissionSettleRound message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetMissionSettleRound, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetMissionSettleRound message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetMissionSettleRound
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetMissionSettleRound;

        /**
         * Gets the default type url for C2PS_PlanetMissionSettleRound
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetMissionSettleRound {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1275
        }
    }

    /** Properties of a PS2C_PlanetMissionSettleRound_Ack. */
    interface IPS2C_PlanetMissionSettleRound_Ack {

        /** PS2C_PlanetMissionSettleRound_Ack code */
        code?: (pbmsg.PS2C_PlanetMissionSettleRound_Ack.AckCode|null);

        /** PS2C_PlanetMissionSettleRound_Ack settledRound */
        settledRound?: (number|null);
    }

    /** Represents a PS2C_PlanetMissionSettleRound_Ack. */
    class PS2C_PlanetMissionSettleRound_Ack implements IPS2C_PlanetMissionSettleRound_Ack {

        /**
         * Constructs a new PS2C_PlanetMissionSettleRound_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetMissionSettleRound_Ack);

        /** PS2C_PlanetMissionSettleRound_Ack code. */
        public code: pbmsg.PS2C_PlanetMissionSettleRound_Ack.AckCode;

        /** PS2C_PlanetMissionSettleRound_Ack settledRound. */
        public settledRound: number;

        /**
         * Encodes the specified PS2C_PlanetMissionSettleRound_Ack message. Does not implicitly {@link pbmsg.PS2C_PlanetMissionSettleRound_Ack.verify|verify} messages.
         * @param m PS2C_PlanetMissionSettleRound_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetMissionSettleRound_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetMissionSettleRound_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetMissionSettleRound_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetMissionSettleRound_Ack;

        /**
         * Gets the default type url for PS2C_PlanetMissionSettleRound_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetMissionSettleRound_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1276
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_GetPlanetContributionRank. */
    interface IC2PS_GetPlanetContributionRank {

        /** C2PS_GetPlanetContributionRank rankType */
        rankType?: (pbmsg.EPlanetDonationRankType|null);
    }

    /** Represents a C2PS_GetPlanetContributionRank. */
    class C2PS_GetPlanetContributionRank implements IC2PS_GetPlanetContributionRank {

        /**
         * Constructs a new C2PS_GetPlanetContributionRank.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_GetPlanetContributionRank);

        /** C2PS_GetPlanetContributionRank rankType. */
        public rankType: pbmsg.EPlanetDonationRankType;

        /**
         * Encodes the specified C2PS_GetPlanetContributionRank message. Does not implicitly {@link pbmsg.C2PS_GetPlanetContributionRank.verify|verify} messages.
         * @param m C2PS_GetPlanetContributionRank message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_GetPlanetContributionRank, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_GetPlanetContributionRank message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_GetPlanetContributionRank
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_GetPlanetContributionRank;

        /**
         * Gets the default type url for C2PS_GetPlanetContributionRank
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_GetPlanetContributionRank {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1277
        }
    }

    /** Properties of a PlanetContribution. */
    interface IPlanetContribution {

        /** PlanetContribution userId */
        userId?: (string|null);

        /** PlanetContribution contribution */
        contribution?: (number|null);

        /** PlanetContribution contributeTime */
        contributeTime?: (number|null);
    }

    /** Represents a PlanetContribution. */
    class PlanetContribution implements IPlanetContribution {

        /**
         * Constructs a new PlanetContribution.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPlanetContribution);

        /** PlanetContribution userId. */
        public userId: string;

        /** PlanetContribution contribution. */
        public contribution: number;

        /** PlanetContribution contributeTime. */
        public contributeTime: number;

        /**
         * Encodes the specified PlanetContribution message. Does not implicitly {@link pbmsg.PlanetContribution.verify|verify} messages.
         * @param m PlanetContribution message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPlanetContribution, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PlanetContribution message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetContribution
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PlanetContribution;

        /**
         * Gets the default type url for PlanetContribution
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a PS2C_GetPlanetContributionRank_Ack. */
    interface IPS2C_GetPlanetContributionRank_Ack {

        /** PS2C_GetPlanetContributionRank_Ack code */
        code?: (pbmsg.PS2C_GetPlanetContributionRank_Ack.AckCode|null);

        /** PS2C_GetPlanetContributionRank_Ack rankType */
        rankType?: (pbmsg.EPlanetDonationRankType|null);

        /** PS2C_GetPlanetContributionRank_Ack donations */
        donations?: (pbmsg.IPlanetContribution[]|null);
    }

    /** Represents a PS2C_GetPlanetContributionRank_Ack. */
    class PS2C_GetPlanetContributionRank_Ack implements IPS2C_GetPlanetContributionRank_Ack {

        /**
         * Constructs a new PS2C_GetPlanetContributionRank_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_GetPlanetContributionRank_Ack);

        /** PS2C_GetPlanetContributionRank_Ack code. */
        public code: pbmsg.PS2C_GetPlanetContributionRank_Ack.AckCode;

        /** PS2C_GetPlanetContributionRank_Ack rankType. */
        public rankType: pbmsg.EPlanetDonationRankType;

        /** PS2C_GetPlanetContributionRank_Ack donations. */
        public donations: pbmsg.IPlanetContribution[];

        /**
         * Encodes the specified PS2C_GetPlanetContributionRank_Ack message. Does not implicitly {@link pbmsg.PS2C_GetPlanetContributionRank_Ack.verify|verify} messages.
         * @param m PS2C_GetPlanetContributionRank_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_GetPlanetContributionRank_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_GetPlanetContributionRank_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlanetContributionRank_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_GetPlanetContributionRank_Ack;

        /**
         * Gets the default type url for PS2C_GetPlanetContributionRank_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_GetPlanetContributionRank_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1278
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2PS_PlanetFurnitureShop. */
    interface IC2PS_PlanetFurnitureShop {
    }

    /** Represents a C2PS_PlanetFurnitureShop. */
    class C2PS_PlanetFurnitureShop implements IC2PS_PlanetFurnitureShop {

        /**
         * Constructs a new C2PS_PlanetFurnitureShop.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_PlanetFurnitureShop);

        /**
         * Encodes the specified C2PS_PlanetFurnitureShop message. Does not implicitly {@link pbmsg.C2PS_PlanetFurnitureShop.verify|verify} messages.
         * @param m C2PS_PlanetFurnitureShop message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_PlanetFurnitureShop, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_PlanetFurnitureShop message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_PlanetFurnitureShop
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_PlanetFurnitureShop;

        /**
         * Gets the default type url for C2PS_PlanetFurnitureShop
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_PlanetFurnitureShop {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1279
        }
    }

    /** Properties of a PS2C_PlanetFurnitureShopAck. */
    interface IPS2C_PlanetFurnitureShopAck {

        /** PS2C_PlanetFurnitureShopAck code */
        code?: (pbmsg.PS2C_PlanetFurnitureShopAck.AckCode|null);

        /** PS2C_PlanetFurnitureShopAck furnitureVoucher */
        furnitureVoucher?: (number|null);

        /** PS2C_PlanetFurnitureShopAck expireTime */
        expireTime?: (number|null);

        /** PS2C_PlanetFurnitureShopAck items */
        items?: (pbmsg.PS2C_PlanetFurnitureShopAck.IFurnitureShopItem[]|null);
    }

    /** Represents a PS2C_PlanetFurnitureShopAck. */
    class PS2C_PlanetFurnitureShopAck implements IPS2C_PlanetFurnitureShopAck {

        /**
         * Constructs a new PS2C_PlanetFurnitureShopAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_PlanetFurnitureShopAck);

        /** PS2C_PlanetFurnitureShopAck code. */
        public code: pbmsg.PS2C_PlanetFurnitureShopAck.AckCode;

        /** PS2C_PlanetFurnitureShopAck furnitureVoucher. */
        public furnitureVoucher: number;

        /** PS2C_PlanetFurnitureShopAck expireTime. */
        public expireTime: number;

        /** PS2C_PlanetFurnitureShopAck items. */
        public items: pbmsg.PS2C_PlanetFurnitureShopAck.IFurnitureShopItem[];

        /**
         * Encodes the specified PS2C_PlanetFurnitureShopAck message. Does not implicitly {@link pbmsg.PS2C_PlanetFurnitureShopAck.verify|verify} messages.
         * @param m PS2C_PlanetFurnitureShopAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_PlanetFurnitureShopAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_PlanetFurnitureShopAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetFurnitureShopAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetFurnitureShopAck;

        /**
         * Gets the default type url for PS2C_PlanetFurnitureShopAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_PlanetFurnitureShopAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1280
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a FurnitureShopItem. */
        interface IFurnitureShopItem {

            /** FurnitureShopItem furnitureId */
            furnitureId?: (number|null);

            /** FurnitureShopItem price */
            price?: (number|null);

            /** FurnitureShopItem order */
            order?: (number|null);
        }

        /** Represents a FurnitureShopItem. */
        class FurnitureShopItem implements IFurnitureShopItem {

            /**
             * Constructs a new FurnitureShopItem.
             * @param [p] Properties to set
             */
            constructor(p?: pbmsg.PS2C_PlanetFurnitureShopAck.IFurnitureShopItem);

            /** FurnitureShopItem furnitureId. */
            public furnitureId: number;

            /** FurnitureShopItem price. */
            public price: number;

            /** FurnitureShopItem order. */
            public order: number;

            /**
             * Encodes the specified FurnitureShopItem message. Does not implicitly {@link pbmsg.PS2C_PlanetFurnitureShopAck.FurnitureShopItem.verify|verify} messages.
             * @param m FurnitureShopItem message or plain object to encode
             * @param [w] Writer to encode to
             * @returns Writer
             */
            public static encode(m: pbmsg.PS2C_PlanetFurnitureShopAck.IFurnitureShopItem, w?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a FurnitureShopItem message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns FurnitureShopItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_PlanetFurnitureShopAck.FurnitureShopItem;

            /**
             * Gets the default type url for FurnitureShopItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }

    /** Properties of a C2PS_BuyFurnitureInShop. */
    interface IC2PS_BuyFurnitureInShop {

        /** C2PS_BuyFurnitureInShop furnitureId */
        furnitureId?: (number|null);
    }

    /** Represents a C2PS_BuyFurnitureInShop. */
    class C2PS_BuyFurnitureInShop implements IC2PS_BuyFurnitureInShop {

        /**
         * Constructs a new C2PS_BuyFurnitureInShop.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2PS_BuyFurnitureInShop);

        /** C2PS_BuyFurnitureInShop furnitureId. */
        public furnitureId: number;

        /**
         * Encodes the specified C2PS_BuyFurnitureInShop message. Does not implicitly {@link pbmsg.C2PS_BuyFurnitureInShop.verify|verify} messages.
         * @param m C2PS_BuyFurnitureInShop message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2PS_BuyFurnitureInShop, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2PS_BuyFurnitureInShop message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2PS_BuyFurnitureInShop
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2PS_BuyFurnitureInShop;

        /**
         * Gets the default type url for C2PS_BuyFurnitureInShop
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2PS_BuyFurnitureInShop {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1281
        }
    }

    /** Properties of a PS2C_BuyFurnitureInShopAck. */
    interface IPS2C_BuyFurnitureInShopAck {

        /** PS2C_BuyFurnitureInShopAck code */
        code?: (pbmsg.PS2C_BuyFurnitureInShopAck.AckCode|null);

        /** PS2C_BuyFurnitureInShopAck furnitureVoucher */
        furnitureVoucher?: (number|null);
    }

    /** Represents a PS2C_BuyFurnitureInShopAck. */
    class PS2C_BuyFurnitureInShopAck implements IPS2C_BuyFurnitureInShopAck {

        /**
         * Constructs a new PS2C_BuyFurnitureInShopAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_BuyFurnitureInShopAck);

        /** PS2C_BuyFurnitureInShopAck code. */
        public code: pbmsg.PS2C_BuyFurnitureInShopAck.AckCode;

        /** PS2C_BuyFurnitureInShopAck furnitureVoucher. */
        public furnitureVoucher: number;

        /**
         * Encodes the specified PS2C_BuyFurnitureInShopAck message. Does not implicitly {@link pbmsg.PS2C_BuyFurnitureInShopAck.verify|verify} messages.
         * @param m PS2C_BuyFurnitureInShopAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_BuyFurnitureInShopAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_BuyFurnitureInShopAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_BuyFurnitureInShopAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_BuyFurnitureInShopAck;

        /**
         * Gets the default type url for PS2C_BuyFurnitureInShopAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_BuyFurnitureInShopAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1282
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessFurnitureVoucher = 2,
            OutOfTime = 3,
            AlreadyHave = 4,
            JobDenied = 5
        }
    }

    /** Properties of a PS2C_SyncPlanetExpAndLevel. */
    interface IPS2C_SyncPlanetExpAndLevel {

        /** PS2C_SyncPlanetExpAndLevel code */
        code?: (pbmsg.PS2C_SyncPlanetExpAndLevel.AckCode|null);

        /** PS2C_SyncPlanetExpAndLevel exp */
        exp?: (number|null);

        /** PS2C_SyncPlanetExpAndLevel level */
        level?: (number|null);
    }

    /** Represents a PS2C_SyncPlanetExpAndLevel. */
    class PS2C_SyncPlanetExpAndLevel implements IPS2C_SyncPlanetExpAndLevel {

        /**
         * Constructs a new PS2C_SyncPlanetExpAndLevel.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IPS2C_SyncPlanetExpAndLevel);

        /** PS2C_SyncPlanetExpAndLevel code. */
        public code: pbmsg.PS2C_SyncPlanetExpAndLevel.AckCode;

        /** PS2C_SyncPlanetExpAndLevel exp. */
        public exp: number;

        /** PS2C_SyncPlanetExpAndLevel level. */
        public level: number;

        /**
         * Encodes the specified PS2C_SyncPlanetExpAndLevel message. Does not implicitly {@link pbmsg.PS2C_SyncPlanetExpAndLevel.verify|verify} messages.
         * @param m PS2C_SyncPlanetExpAndLevel message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IPS2C_SyncPlanetExpAndLevel, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PS2C_SyncPlanetExpAndLevel message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_SyncPlanetExpAndLevel
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.PS2C_SyncPlanetExpAndLevel;

        /**
         * Gets the default type url for PS2C_SyncPlanetExpAndLevel
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace PS2C_SyncPlanetExpAndLevel {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1283
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2CS_PlanetChatAskForCard. */
    interface IC2CS_PlanetChatAskForCard {

        /** C2CS_PlanetChatAskForCard cardId */
        cardId?: (number|null);
    }

    /** Represents a C2CS_PlanetChatAskForCard. */
    class C2CS_PlanetChatAskForCard implements IC2CS_PlanetChatAskForCard {

        /**
         * Constructs a new C2CS_PlanetChatAskForCard.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_PlanetChatAskForCard);

        /** C2CS_PlanetChatAskForCard cardId. */
        public cardId: number;

        /**
         * Encodes the specified C2CS_PlanetChatAskForCard message. Does not implicitly {@link pbmsg.C2CS_PlanetChatAskForCard.verify|verify} messages.
         * @param m C2CS_PlanetChatAskForCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_PlanetChatAskForCard, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_PlanetChatAskForCard message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_PlanetChatAskForCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_PlanetChatAskForCard;

        /**
         * Gets the default type url for C2CS_PlanetChatAskForCard
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_PlanetChatAskForCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1284
        }
    }

    /** Properties of a CS2C_PlanetChatAskForCard_Ack. */
    interface ICS2C_PlanetChatAskForCard_Ack {

        /** CS2C_PlanetChatAskForCard_Ack code */
        code?: (pbmsg.CS2C_PlanetChatAskForCard_Ack.AckCode|null);
    }

    /** Represents a CS2C_PlanetChatAskForCard_Ack. */
    class CS2C_PlanetChatAskForCard_Ack implements ICS2C_PlanetChatAskForCard_Ack {

        /**
         * Constructs a new CS2C_PlanetChatAskForCard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_PlanetChatAskForCard_Ack);

        /** CS2C_PlanetChatAskForCard_Ack code. */
        public code: pbmsg.CS2C_PlanetChatAskForCard_Ack.AckCode;

        /**
         * Encodes the specified CS2C_PlanetChatAskForCard_Ack message. Does not implicitly {@link pbmsg.CS2C_PlanetChatAskForCard_Ack.verify|verify} messages.
         * @param m CS2C_PlanetChatAskForCard_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_PlanetChatAskForCard_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_PlanetChatAskForCard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_PlanetChatAskForCard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_PlanetChatAskForCard_Ack;

        /**
         * Gets the default type url for CS2C_PlanetChatAskForCard_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_PlanetChatAskForCard_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1285
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            InvalidCard = 3,
            ShareCountLimit = 4,
            ChatTooFast = 5
        }
    }

    /** Properties of a C2CS_PlanetChatToSendCard. */
    interface IC2CS_PlanetChatToSendCard {

        /** C2CS_PlanetChatToSendCard sendTime */
        sendTime?: (number|null);

        /** C2CS_PlanetChatToSendCard fromUid */
        fromUid?: (string|null);
    }

    /** Represents a C2CS_PlanetChatToSendCard. */
    class C2CS_PlanetChatToSendCard implements IC2CS_PlanetChatToSendCard {

        /**
         * Constructs a new C2CS_PlanetChatToSendCard.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_PlanetChatToSendCard);

        /** C2CS_PlanetChatToSendCard sendTime. */
        public sendTime: number;

        /** C2CS_PlanetChatToSendCard fromUid. */
        public fromUid: string;

        /**
         * Encodes the specified C2CS_PlanetChatToSendCard message. Does not implicitly {@link pbmsg.C2CS_PlanetChatToSendCard.verify|verify} messages.
         * @param m C2CS_PlanetChatToSendCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_PlanetChatToSendCard, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_PlanetChatToSendCard message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_PlanetChatToSendCard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_PlanetChatToSendCard;

        /**
         * Gets the default type url for C2CS_PlanetChatToSendCard
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_PlanetChatToSendCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1286
        }
    }

    /** Properties of a CS2C_PlanetChatToSendCard_Ack. */
    interface ICS2C_PlanetChatToSendCard_Ack {

        /** CS2C_PlanetChatToSendCard_Ack code */
        code?: (pbmsg.CS2C_PlanetChatToSendCard_Ack.AckCode|null);

        /** CS2C_PlanetChatToSendCard_Ack userInfo */
        userInfo?: (pbmsg.IChatUserCommonInfo|null);
    }

    /** Represents a CS2C_PlanetChatToSendCard_Ack. */
    class CS2C_PlanetChatToSendCard_Ack implements ICS2C_PlanetChatToSendCard_Ack {

        /**
         * Constructs a new CS2C_PlanetChatToSendCard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_PlanetChatToSendCard_Ack);

        /** CS2C_PlanetChatToSendCard_Ack code. */
        public code: pbmsg.CS2C_PlanetChatToSendCard_Ack.AckCode;

        /** CS2C_PlanetChatToSendCard_Ack userInfo. */
        public userInfo?: (pbmsg.IChatUserCommonInfo|null);

        /**
         * Encodes the specified CS2C_PlanetChatToSendCard_Ack message. Does not implicitly {@link pbmsg.CS2C_PlanetChatToSendCard_Ack.verify|verify} messages.
         * @param m CS2C_PlanetChatToSendCard_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_PlanetChatToSendCard_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_PlanetChatToSendCard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_PlanetChatToSendCard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_PlanetChatToSendCard_Ack;

        /**
         * Gets the default type url for CS2C_PlanetChatToSendCard_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_PlanetChatToSendCard_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1287
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessCard = 2,
            TargetLimit = 3,
            SendCountLimit = 4,
            NoActivity = 5,
            Repeated = 6,
            HaveSend = 7,
            Expire = 8
        }
    }

    /** Properties of a SetAutomaticKick. */
    interface ISetAutomaticKick {
    }

    /** Represents a SetAutomaticKick. */
    class SetAutomaticKick implements ISetAutomaticKick {

        /**
         * Constructs a new SetAutomaticKick.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ISetAutomaticKick);

        /**
         * Encodes the specified SetAutomaticKick message. Does not implicitly {@link pbmsg.SetAutomaticKick.verify|verify} messages.
         * @param m SetAutomaticKick message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ISetAutomaticKick, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a SetAutomaticKick message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SetAutomaticKick
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.SetAutomaticKick;

        /**
         * Gets the default type url for SetAutomaticKick
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace SetAutomaticKick {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1288
        }
    }

    /** Properties of a C2CS_PlanetChatAskForPostcard. */
    interface IC2CS_PlanetChatAskForPostcard {

        /** C2CS_PlanetChatAskForPostcard cardId */
        cardId?: (number|null);
    }

    /** Represents a C2CS_PlanetChatAskForPostcard. */
    class C2CS_PlanetChatAskForPostcard implements IC2CS_PlanetChatAskForPostcard {

        /**
         * Constructs a new C2CS_PlanetChatAskForPostcard.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_PlanetChatAskForPostcard);

        /** C2CS_PlanetChatAskForPostcard cardId. */
        public cardId: number;

        /**
         * Encodes the specified C2CS_PlanetChatAskForPostcard message. Does not implicitly {@link pbmsg.C2CS_PlanetChatAskForPostcard.verify|verify} messages.
         * @param m C2CS_PlanetChatAskForPostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_PlanetChatAskForPostcard, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_PlanetChatAskForPostcard message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_PlanetChatAskForPostcard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_PlanetChatAskForPostcard;

        /**
         * Gets the default type url for C2CS_PlanetChatAskForPostcard
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_PlanetChatAskForPostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1289
        }
    }

    /** Properties of a CS2C_PlanetChatAskForPostcard_Ack. */
    interface ICS2C_PlanetChatAskForPostcard_Ack {

        /** CS2C_PlanetChatAskForPostcard_Ack code */
        code?: (pbmsg.CS2C_PlanetChatAskForPostcard_Ack.AckCode|null);
    }

    /** Represents a CS2C_PlanetChatAskForPostcard_Ack. */
    class CS2C_PlanetChatAskForPostcard_Ack implements ICS2C_PlanetChatAskForPostcard_Ack {

        /**
         * Constructs a new CS2C_PlanetChatAskForPostcard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_PlanetChatAskForPostcard_Ack);

        /** CS2C_PlanetChatAskForPostcard_Ack code. */
        public code: pbmsg.CS2C_PlanetChatAskForPostcard_Ack.AckCode;

        /**
         * Encodes the specified CS2C_PlanetChatAskForPostcard_Ack message. Does not implicitly {@link pbmsg.CS2C_PlanetChatAskForPostcard_Ack.verify|verify} messages.
         * @param m CS2C_PlanetChatAskForPostcard_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_PlanetChatAskForPostcard_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_PlanetChatAskForPostcard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_PlanetChatAskForPostcard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_PlanetChatAskForPostcard_Ack;

        /**
         * Gets the default type url for CS2C_PlanetChatAskForPostcard_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_PlanetChatAskForPostcard_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1290
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            InvalidCard = 3,
            ShareCountLimit = 4,
            ChatTooFast = 5
        }
    }

    /** Properties of a C2CS_PlanetChatToSendPostcard. */
    interface IC2CS_PlanetChatToSendPostcard {

        /** C2CS_PlanetChatToSendPostcard sendTime */
        sendTime?: (number|null);

        /** C2CS_PlanetChatToSendPostcard fromUid */
        fromUid?: (string|null);
    }

    /** Represents a C2CS_PlanetChatToSendPostcard. */
    class C2CS_PlanetChatToSendPostcard implements IC2CS_PlanetChatToSendPostcard {

        /**
         * Constructs a new C2CS_PlanetChatToSendPostcard.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_PlanetChatToSendPostcard);

        /** C2CS_PlanetChatToSendPostcard sendTime. */
        public sendTime: number;

        /** C2CS_PlanetChatToSendPostcard fromUid. */
        public fromUid: string;

        /**
         * Encodes the specified C2CS_PlanetChatToSendPostcard message. Does not implicitly {@link pbmsg.C2CS_PlanetChatToSendPostcard.verify|verify} messages.
         * @param m C2CS_PlanetChatToSendPostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_PlanetChatToSendPostcard, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_PlanetChatToSendPostcard message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_PlanetChatToSendPostcard
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_PlanetChatToSendPostcard;

        /**
         * Gets the default type url for C2CS_PlanetChatToSendPostcard
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_PlanetChatToSendPostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1291
        }
    }

    /** Properties of a CS2C_PlanetChatToSendPostcard_Ack. */
    interface ICS2C_PlanetChatToSendPostcard_Ack {

        /** CS2C_PlanetChatToSendPostcard_Ack code */
        code?: (pbmsg.CS2C_PlanetChatToSendPostcard_Ack.AckCode|null);

        /** CS2C_PlanetChatToSendPostcard_Ack userInfo */
        userInfo?: (pbmsg.IChatUserCommonInfo|null);
    }

    /** Represents a CS2C_PlanetChatToSendPostcard_Ack. */
    class CS2C_PlanetChatToSendPostcard_Ack implements ICS2C_PlanetChatToSendPostcard_Ack {

        /**
         * Constructs a new CS2C_PlanetChatToSendPostcard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_PlanetChatToSendPostcard_Ack);

        /** CS2C_PlanetChatToSendPostcard_Ack code. */
        public code: pbmsg.CS2C_PlanetChatToSendPostcard_Ack.AckCode;

        /** CS2C_PlanetChatToSendPostcard_Ack userInfo. */
        public userInfo?: (pbmsg.IChatUserCommonInfo|null);

        /**
         * Encodes the specified CS2C_PlanetChatToSendPostcard_Ack message. Does not implicitly {@link pbmsg.CS2C_PlanetChatToSendPostcard_Ack.verify|verify} messages.
         * @param m CS2C_PlanetChatToSendPostcard_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_PlanetChatToSendPostcard_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_PlanetChatToSendPostcard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_PlanetChatToSendPostcard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_PlanetChatToSendPostcard_Ack;

        /**
         * Gets the default type url for CS2C_PlanetChatToSendPostcard_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_PlanetChatToSendPostcard_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1292
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessCard = 2,
            TargetLimit = 3,
            SendCountLimit = 4,
            NoActivity = 5,
            Repeated = 6,
            HaveSend = 7,
            Expire = 8
        }
    }

    /** Properties of a C2CS_SendPrivateChatMsg. */
    interface IC2CS_SendPrivateChatMsg {

        /** C2CS_SendPrivateChatMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** C2CS_SendPrivateChatMsg msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** C2CS_SendPrivateChatMsg content */
        content?: (string|null);

        /** C2CS_SendPrivateChatMsg fid */
        fid?: (string|null);

        /** C2CS_SendPrivateChatMsg selfUid */
        selfUid?: (string|null);
    }

    /** Represents a C2CS_SendPrivateChatMsg. */
    class C2CS_SendPrivateChatMsg implements IC2CS_SendPrivateChatMsg {

        /**
         * Constructs a new C2CS_SendPrivateChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_SendPrivateChatMsg);

        /** C2CS_SendPrivateChatMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** C2CS_SendPrivateChatMsg msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** C2CS_SendPrivateChatMsg content. */
        public content: string;

        /** C2CS_SendPrivateChatMsg fid. */
        public fid: string;

        /** C2CS_SendPrivateChatMsg selfUid. */
        public selfUid: string;

        /**
         * Encodes the specified C2CS_SendPrivateChatMsg message. Does not implicitly {@link pbmsg.C2CS_SendPrivateChatMsg.verify|verify} messages.
         * @param m C2CS_SendPrivateChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_SendPrivateChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_SendPrivateChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_SendPrivateChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_SendPrivateChatMsg;

        /**
         * Gets the default type url for C2CS_SendPrivateChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_SendPrivateChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1301
        }
    }

    /** Properties of a CS2C_SendPrivateChatMsgAck. */
    interface ICS2C_SendPrivateChatMsgAck {

        /** CS2C_SendPrivateChatMsgAck code */
        code?: (pbmsg.CS2C_SendPrivateChatMsgAck.AckCode|null);

        /** CS2C_SendPrivateChatMsgAck msg */
        msg?: (pbmsg.IChatMsgInfo|null);
    }

    /** Represents a CS2C_SendPrivateChatMsgAck. */
    class CS2C_SendPrivateChatMsgAck implements ICS2C_SendPrivateChatMsgAck {

        /**
         * Constructs a new CS2C_SendPrivateChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_SendPrivateChatMsgAck);

        /** CS2C_SendPrivateChatMsgAck code. */
        public code: pbmsg.CS2C_SendPrivateChatMsgAck.AckCode;

        /** CS2C_SendPrivateChatMsgAck msg. */
        public msg?: (pbmsg.IChatMsgInfo|null);

        /**
         * Encodes the specified CS2C_SendPrivateChatMsgAck message. Does not implicitly {@link pbmsg.CS2C_SendPrivateChatMsgAck.verify|verify} messages.
         * @param m CS2C_SendPrivateChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_SendPrivateChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_SendPrivateChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_SendPrivateChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_SendPrivateChatMsgAck;

        /**
         * Gets the default type url for CS2C_SendPrivateChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_SendPrivateChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1302
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ChatTooFast = 2,
            NoPermission = 3,
            Sensitive = 4
        }
    }

    /** Properties of a CS2FS_SendPrivateChatMsg. */
    interface ICS2FS_SendPrivateChatMsg {

        /** CS2FS_SendPrivateChatMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** CS2FS_SendPrivateChatMsg msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** CS2FS_SendPrivateChatMsg content */
        content?: (string|null);

        /** CS2FS_SendPrivateChatMsg fid */
        fid?: (string|null);

        /** CS2FS_SendPrivateChatMsg selfUid */
        selfUid?: (string|null);
    }

    /** Represents a CS2FS_SendPrivateChatMsg. */
    class CS2FS_SendPrivateChatMsg implements ICS2FS_SendPrivateChatMsg {

        /**
         * Constructs a new CS2FS_SendPrivateChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2FS_SendPrivateChatMsg);

        /** CS2FS_SendPrivateChatMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** CS2FS_SendPrivateChatMsg msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** CS2FS_SendPrivateChatMsg content. */
        public content: string;

        /** CS2FS_SendPrivateChatMsg fid. */
        public fid: string;

        /** CS2FS_SendPrivateChatMsg selfUid. */
        public selfUid: string;

        /**
         * Encodes the specified CS2FS_SendPrivateChatMsg message. Does not implicitly {@link pbmsg.CS2FS_SendPrivateChatMsg.verify|verify} messages.
         * @param m CS2FS_SendPrivateChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2FS_SendPrivateChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2FS_SendPrivateChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2FS_SendPrivateChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2FS_SendPrivateChatMsg;

        /**
         * Gets the default type url for CS2FS_SendPrivateChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2FS_SendPrivateChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1303
        }
    }

    /** Properties of a CS2FS_ReceivePrivateChatMsg. */
    interface ICS2FS_ReceivePrivateChatMsg {

        /** CS2FS_ReceivePrivateChatMsg chatType */
        chatType?: (pbmsg.EChatChannelT|null);

        /** CS2FS_ReceivePrivateChatMsg msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** CS2FS_ReceivePrivateChatMsg content */
        content?: (string|null);

        /** CS2FS_ReceivePrivateChatMsg fid */
        fid?: (string|null);

        /** CS2FS_ReceivePrivateChatMsg selfUid */
        selfUid?: (string|null);

        /** CS2FS_ReceivePrivateChatMsg sendTime */
        sendTime?: (number|null);
    }

    /** Represents a CS2FS_ReceivePrivateChatMsg. */
    class CS2FS_ReceivePrivateChatMsg implements ICS2FS_ReceivePrivateChatMsg {

        /**
         * Constructs a new CS2FS_ReceivePrivateChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2FS_ReceivePrivateChatMsg);

        /** CS2FS_ReceivePrivateChatMsg chatType. */
        public chatType: pbmsg.EChatChannelT;

        /** CS2FS_ReceivePrivateChatMsg msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** CS2FS_ReceivePrivateChatMsg content. */
        public content: string;

        /** CS2FS_ReceivePrivateChatMsg fid. */
        public fid: string;

        /** CS2FS_ReceivePrivateChatMsg selfUid. */
        public selfUid: string;

        /** CS2FS_ReceivePrivateChatMsg sendTime. */
        public sendTime: number;

        /**
         * Encodes the specified CS2FS_ReceivePrivateChatMsg message. Does not implicitly {@link pbmsg.CS2FS_ReceivePrivateChatMsg.verify|verify} messages.
         * @param m CS2FS_ReceivePrivateChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2FS_ReceivePrivateChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2FS_ReceivePrivateChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2FS_ReceivePrivateChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2FS_ReceivePrivateChatMsg;

        /**
         * Gets the default type url for CS2FS_ReceivePrivateChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2FS_ReceivePrivateChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1304
        }
    }

    /** Properties of a C2CS_GetHistoryPrivateChatMsg. */
    interface IC2CS_GetHistoryPrivateChatMsg {

        /** C2CS_GetHistoryPrivateChatMsg sendTime */
        sendTime?: (number|null);

        /** C2CS_GetHistoryPrivateChatMsg fid */
        fid?: (string|null);
    }

    /** Represents a C2CS_GetHistoryPrivateChatMsg. */
    class C2CS_GetHistoryPrivateChatMsg implements IC2CS_GetHistoryPrivateChatMsg {

        /**
         * Constructs a new C2CS_GetHistoryPrivateChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_GetHistoryPrivateChatMsg);

        /** C2CS_GetHistoryPrivateChatMsg sendTime. */
        public sendTime: number;

        /** C2CS_GetHistoryPrivateChatMsg fid. */
        public fid: string;

        /**
         * Encodes the specified C2CS_GetHistoryPrivateChatMsg message. Does not implicitly {@link pbmsg.C2CS_GetHistoryPrivateChatMsg.verify|verify} messages.
         * @param m C2CS_GetHistoryPrivateChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_GetHistoryPrivateChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_GetHistoryPrivateChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_GetHistoryPrivateChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_GetHistoryPrivateChatMsg;

        /**
         * Gets the default type url for C2CS_GetHistoryPrivateChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_GetHistoryPrivateChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1305
        }
    }

    /** Properties of a CS2C_GetHistoryPrivateChatMsgAck. */
    interface ICS2C_GetHistoryPrivateChatMsgAck {

        /** CS2C_GetHistoryPrivateChatMsgAck code */
        code?: (pbmsg.CS2C_GetHistoryPrivateChatMsgAck.AckCode|null);

        /** CS2C_GetHistoryPrivateChatMsgAck msgs */
        msgs?: (pbmsg.IChatMsgInfo[]|null);

        /** CS2C_GetHistoryPrivateChatMsgAck maxNum */
        maxNum?: (number|null);
    }

    /** Represents a CS2C_GetHistoryPrivateChatMsgAck. */
    class CS2C_GetHistoryPrivateChatMsgAck implements ICS2C_GetHistoryPrivateChatMsgAck {

        /**
         * Constructs a new CS2C_GetHistoryPrivateChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_GetHistoryPrivateChatMsgAck);

        /** CS2C_GetHistoryPrivateChatMsgAck code. */
        public code: pbmsg.CS2C_GetHistoryPrivateChatMsgAck.AckCode;

        /** CS2C_GetHistoryPrivateChatMsgAck msgs. */
        public msgs: pbmsg.IChatMsgInfo[];

        /** CS2C_GetHistoryPrivateChatMsgAck maxNum. */
        public maxNum: number;

        /**
         * Encodes the specified CS2C_GetHistoryPrivateChatMsgAck message. Does not implicitly {@link pbmsg.CS2C_GetHistoryPrivateChatMsgAck.verify|verify} messages.
         * @param m CS2C_GetHistoryPrivateChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_GetHistoryPrivateChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_GetHistoryPrivateChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_GetHistoryPrivateChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_GetHistoryPrivateChatMsgAck;

        /**
         * Gets the default type url for CS2C_GetHistoryPrivateChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_GetHistoryPrivateChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1306
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a CS2FS_GetHistoryPrivateChatMsg. */
    interface ICS2FS_GetHistoryPrivateChatMsg {

        /** CS2FS_GetHistoryPrivateChatMsg sendTime */
        sendTime?: (number|null);

        /** CS2FS_GetHistoryPrivateChatMsg fid */
        fid?: (string|null);
    }

    /** Represents a CS2FS_GetHistoryPrivateChatMsg. */
    class CS2FS_GetHistoryPrivateChatMsg implements ICS2FS_GetHistoryPrivateChatMsg {

        /**
         * Constructs a new CS2FS_GetHistoryPrivateChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2FS_GetHistoryPrivateChatMsg);

        /** CS2FS_GetHistoryPrivateChatMsg sendTime. */
        public sendTime: number;

        /** CS2FS_GetHistoryPrivateChatMsg fid. */
        public fid: string;

        /**
         * Encodes the specified CS2FS_GetHistoryPrivateChatMsg message. Does not implicitly {@link pbmsg.CS2FS_GetHistoryPrivateChatMsg.verify|verify} messages.
         * @param m CS2FS_GetHistoryPrivateChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2FS_GetHistoryPrivateChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2FS_GetHistoryPrivateChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2FS_GetHistoryPrivateChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2FS_GetHistoryPrivateChatMsg;

        /**
         * Gets the default type url for CS2FS_GetHistoryPrivateChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2FS_GetHistoryPrivateChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1307
        }
    }

    /** Properties of a WishBottleMsg. */
    interface IWishBottleMsg {

        /** WishBottleMsg index */
        index?: (number|null);

        /** WishBottleMsg uid */
        uid?: (string|null);

        /** WishBottleMsg name */
        name?: (string|null);

        /** WishBottleMsg avatar */
        avatar?: (string|null);

        /** WishBottleMsg adCode */
        adCode?: (string|null);

        /** WishBottleMsg content */
        content?: (string|null);
    }

    /** Represents a WishBottleMsg. */
    class WishBottleMsg implements IWishBottleMsg {

        /**
         * Constructs a new WishBottleMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IWishBottleMsg);

        /** WishBottleMsg index. */
        public index: number;

        /** WishBottleMsg uid. */
        public uid: string;

        /** WishBottleMsg name. */
        public name: string;

        /** WishBottleMsg avatar. */
        public avatar: string;

        /** WishBottleMsg adCode. */
        public adCode: string;

        /** WishBottleMsg content. */
        public content: string;

        /**
         * Encodes the specified WishBottleMsg message. Does not implicitly {@link pbmsg.WishBottleMsg.verify|verify} messages.
         * @param m WishBottleMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IWishBottleMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WishBottleMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns WishBottleMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.WishBottleMsg;

        /**
         * Gets the default type url for WishBottleMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WishBottleInfo. */
    interface IWishBottleInfo {

        /** WishBottleInfo id */
        id?: (string|null);

        /** WishBottleInfo ownerSkinId */
        ownerSkinId?: (number|null);

        /** WishBottleInfo likeNum */
        likeNum?: (number|null);

        /** WishBottleInfo createTime */
        createTime?: (number|null);

        /** WishBottleInfo updateTime */
        updateTime?: (number|null);

        /** WishBottleInfo isLiked */
        isLiked?: (boolean|null);

        /** WishBottleInfo comments */
        comments?: (pbmsg.IWishBottleMsg[]|null);
    }

    /** Represents a WishBottleInfo. */
    class WishBottleInfo implements IWishBottleInfo {

        /**
         * Constructs a new WishBottleInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IWishBottleInfo);

        /** WishBottleInfo id. */
        public id: string;

        /** WishBottleInfo ownerSkinId. */
        public ownerSkinId: number;

        /** WishBottleInfo likeNum. */
        public likeNum: number;

        /** WishBottleInfo createTime. */
        public createTime: number;

        /** WishBottleInfo updateTime. */
        public updateTime: number;

        /** WishBottleInfo isLiked. */
        public isLiked: boolean;

        /** WishBottleInfo comments. */
        public comments: pbmsg.IWishBottleMsg[];

        /**
         * Encodes the specified WishBottleInfo message. Does not implicitly {@link pbmsg.WishBottleInfo.verify|verify} messages.
         * @param m WishBottleInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IWishBottleInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WishBottleInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns WishBottleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.WishBottleInfo;

        /**
         * Gets the default type url for WishBottleInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WishBottleBaseInfo. */
    interface IWishBottleBaseInfo {

        /** WishBottleBaseInfo id */
        id?: (string|null);

        /** WishBottleBaseInfo content */
        content?: (string|null);

        /** WishBottleBaseInfo likeNum */
        likeNum?: (number|null);

        /** WishBottleBaseInfo commentNum */
        commentNum?: (number|null);

        /** WishBottleBaseInfo timestamp */
        timestamp?: (number|null);

        /** WishBottleBaseInfo likeRedDot */
        likeRedDot?: (boolean|null);

        /** WishBottleBaseInfo commentRedDot */
        commentRedDot?: (boolean|null);
    }

    /** Represents a WishBottleBaseInfo. */
    class WishBottleBaseInfo implements IWishBottleBaseInfo {

        /**
         * Constructs a new WishBottleBaseInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IWishBottleBaseInfo);

        /** WishBottleBaseInfo id. */
        public id: string;

        /** WishBottleBaseInfo content. */
        public content: string;

        /** WishBottleBaseInfo likeNum. */
        public likeNum: number;

        /** WishBottleBaseInfo commentNum. */
        public commentNum: number;

        /** WishBottleBaseInfo timestamp. */
        public timestamp: number;

        /** WishBottleBaseInfo likeRedDot. */
        public likeRedDot: boolean;

        /** WishBottleBaseInfo commentRedDot. */
        public commentRedDot: boolean;

        /**
         * Encodes the specified WishBottleBaseInfo message. Does not implicitly {@link pbmsg.WishBottleBaseInfo.verify|verify} messages.
         * @param m WishBottleBaseInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IWishBottleBaseInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WishBottleBaseInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns WishBottleBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.WishBottleBaseInfo;

        /**
         * Gets the default type url for WishBottleBaseInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a C2CS_WishBottleWish. */
    interface IC2CS_WishBottleWish {

        /** C2CS_WishBottleWish content */
        content?: (string|null);
    }

    /** Represents a C2CS_WishBottleWish. */
    class C2CS_WishBottleWish implements IC2CS_WishBottleWish {

        /**
         * Constructs a new C2CS_WishBottleWish.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleWish);

        /** C2CS_WishBottleWish content. */
        public content: string;

        /**
         * Encodes the specified C2CS_WishBottleWish message. Does not implicitly {@link pbmsg.C2CS_WishBottleWish.verify|verify} messages.
         * @param m C2CS_WishBottleWish message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleWish, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleWish message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleWish
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleWish;

        /**
         * Gets the default type url for C2CS_WishBottleWish
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleWish {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1310
        }
    }

    /** Properties of a CS2C_WishBottleWish_Ack. */
    interface ICS2C_WishBottleWish_Ack {

        /** CS2C_WishBottleWish_Ack code */
        code?: (pbmsg.CS2C_WishBottleWish_Ack.AckCode|null);
    }

    /** Represents a CS2C_WishBottleWish_Ack. */
    class CS2C_WishBottleWish_Ack implements ICS2C_WishBottleWish_Ack {

        /**
         * Constructs a new CS2C_WishBottleWish_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleWish_Ack);

        /** CS2C_WishBottleWish_Ack code. */
        public code: pbmsg.CS2C_WishBottleWish_Ack.AckCode;

        /**
         * Encodes the specified CS2C_WishBottleWish_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleWish_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleWish_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleWish_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleWish_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleWish_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleWish_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleWish_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleWish_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1311
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            AlreadyWished = 3,
            TooLong = 4,
            Moderation = 5
        }
    }

    /** Properties of a C2CS_WishBottleGetOne. */
    interface IC2CS_WishBottleGetOne {

        /** C2CS_WishBottleGetOne commentOffset */
        commentOffset?: (number|null);
    }

    /** Represents a C2CS_WishBottleGetOne. */
    class C2CS_WishBottleGetOne implements IC2CS_WishBottleGetOne {

        /**
         * Constructs a new C2CS_WishBottleGetOne.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleGetOne);

        /** C2CS_WishBottleGetOne commentOffset. */
        public commentOffset: number;

        /**
         * Encodes the specified C2CS_WishBottleGetOne message. Does not implicitly {@link pbmsg.C2CS_WishBottleGetOne.verify|verify} messages.
         * @param m C2CS_WishBottleGetOne message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleGetOne, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleGetOne message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleGetOne
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleGetOne;

        /**
         * Gets the default type url for C2CS_WishBottleGetOne
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleGetOne {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1312
        }
    }

    /** Properties of a CS2C_WishBottleGetOne_Ack. */
    interface ICS2C_WishBottleGetOne_Ack {

        /** CS2C_WishBottleGetOne_Ack code */
        code?: (pbmsg.CS2C_WishBottleGetOne_Ack.AckCode|null);

        /** CS2C_WishBottleGetOne_Ack wishingBottle */
        wishingBottle?: (pbmsg.IWishBottleInfo|null);
    }

    /** Represents a CS2C_WishBottleGetOne_Ack. */
    class CS2C_WishBottleGetOne_Ack implements ICS2C_WishBottleGetOne_Ack {

        /**
         * Constructs a new CS2C_WishBottleGetOne_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleGetOne_Ack);

        /** CS2C_WishBottleGetOne_Ack code. */
        public code: pbmsg.CS2C_WishBottleGetOne_Ack.AckCode;

        /** CS2C_WishBottleGetOne_Ack wishingBottle. */
        public wishingBottle?: (pbmsg.IWishBottleInfo|null);

        /**
         * Encodes the specified CS2C_WishBottleGetOne_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleGetOne_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleGetOne_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleGetOne_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleGetOne_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleGetOne_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleGetOne_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleGetOne_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleGetOne_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1313
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            NotEnough = 3,
            GainFail = 4
        }
    }

    /** Properties of a C2CS_MyWishBottles. */
    interface IC2CS_MyWishBottles {
    }

    /** Represents a C2CS_MyWishBottles. */
    class C2CS_MyWishBottles implements IC2CS_MyWishBottles {

        /**
         * Constructs a new C2CS_MyWishBottles.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_MyWishBottles);

        /**
         * Encodes the specified C2CS_MyWishBottles message. Does not implicitly {@link pbmsg.C2CS_MyWishBottles.verify|verify} messages.
         * @param m C2CS_MyWishBottles message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_MyWishBottles, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_MyWishBottles message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_MyWishBottles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_MyWishBottles;

        /**
         * Gets the default type url for C2CS_MyWishBottles
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_MyWishBottles {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1314
        }
    }

    /** Properties of a CS2C_MyWishBottles_Ack. */
    interface ICS2C_MyWishBottles_Ack {

        /** CS2C_MyWishBottles_Ack code */
        code?: (pbmsg.CS2C_MyWishBottles_Ack.AckCode|null);

        /** CS2C_MyWishBottles_Ack bottles */
        bottles?: (pbmsg.IWishBottleBaseInfo[]|null);
    }

    /** Represents a CS2C_MyWishBottles_Ack. */
    class CS2C_MyWishBottles_Ack implements ICS2C_MyWishBottles_Ack {

        /**
         * Constructs a new CS2C_MyWishBottles_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_MyWishBottles_Ack);

        /** CS2C_MyWishBottles_Ack code. */
        public code: pbmsg.CS2C_MyWishBottles_Ack.AckCode;

        /** CS2C_MyWishBottles_Ack bottles. */
        public bottles: pbmsg.IWishBottleBaseInfo[];

        /**
         * Encodes the specified CS2C_MyWishBottles_Ack message. Does not implicitly {@link pbmsg.CS2C_MyWishBottles_Ack.verify|verify} messages.
         * @param m CS2C_MyWishBottles_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_MyWishBottles_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_MyWishBottles_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_MyWishBottles_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_MyWishBottles_Ack;

        /**
         * Gets the default type url for CS2C_MyWishBottles_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_MyWishBottles_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1315
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2CS_MyGetWishBottles. */
    interface IC2CS_MyGetWishBottles {
    }

    /** Represents a C2CS_MyGetWishBottles. */
    class C2CS_MyGetWishBottles implements IC2CS_MyGetWishBottles {

        /**
         * Constructs a new C2CS_MyGetWishBottles.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_MyGetWishBottles);

        /**
         * Encodes the specified C2CS_MyGetWishBottles message. Does not implicitly {@link pbmsg.C2CS_MyGetWishBottles.verify|verify} messages.
         * @param m C2CS_MyGetWishBottles message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_MyGetWishBottles, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_MyGetWishBottles message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_MyGetWishBottles
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_MyGetWishBottles;

        /**
         * Gets the default type url for C2CS_MyGetWishBottles
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_MyGetWishBottles {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1316
        }
    }

    /** Properties of a CS2C_MyGetWishBottles_Ack. */
    interface ICS2C_MyGetWishBottles_Ack {

        /** CS2C_MyGetWishBottles_Ack code */
        code?: (pbmsg.CS2C_MyGetWishBottles_Ack.AckCode|null);

        /** CS2C_MyGetWishBottles_Ack bottles */
        bottles?: (pbmsg.IWishBottleBaseInfo[]|null);
    }

    /** Represents a CS2C_MyGetWishBottles_Ack. */
    class CS2C_MyGetWishBottles_Ack implements ICS2C_MyGetWishBottles_Ack {

        /**
         * Constructs a new CS2C_MyGetWishBottles_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_MyGetWishBottles_Ack);

        /** CS2C_MyGetWishBottles_Ack code. */
        public code: pbmsg.CS2C_MyGetWishBottles_Ack.AckCode;

        /** CS2C_MyGetWishBottles_Ack bottles. */
        public bottles: pbmsg.IWishBottleBaseInfo[];

        /**
         * Encodes the specified CS2C_MyGetWishBottles_Ack message. Does not implicitly {@link pbmsg.CS2C_MyGetWishBottles_Ack.verify|verify} messages.
         * @param m CS2C_MyGetWishBottles_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_MyGetWishBottles_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_MyGetWishBottles_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_MyGetWishBottles_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_MyGetWishBottles_Ack;

        /**
         * Gets the default type url for CS2C_MyGetWishBottles_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_MyGetWishBottles_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1317
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2CS_WishBottleView. */
    interface IC2CS_WishBottleView {

        /** C2CS_WishBottleView bottleId */
        bottleId?: (string|null);

        /** C2CS_WishBottleView commentStartIndex */
        commentStartIndex?: (number|null);

        /** C2CS_WishBottleView commentOffset */
        commentOffset?: (number|null);
    }

    /** Represents a C2CS_WishBottleView. */
    class C2CS_WishBottleView implements IC2CS_WishBottleView {

        /**
         * Constructs a new C2CS_WishBottleView.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleView);

        /** C2CS_WishBottleView bottleId. */
        public bottleId: string;

        /** C2CS_WishBottleView commentStartIndex. */
        public commentStartIndex: number;

        /** C2CS_WishBottleView commentOffset. */
        public commentOffset: number;

        /**
         * Encodes the specified C2CS_WishBottleView message. Does not implicitly {@link pbmsg.C2CS_WishBottleView.verify|verify} messages.
         * @param m C2CS_WishBottleView message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleView, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleView message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleView
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleView;

        /**
         * Gets the default type url for C2CS_WishBottleView
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleView {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1318
        }
    }

    /** Properties of a CS2C_WishBottleView_Ack. */
    interface ICS2C_WishBottleView_Ack {

        /** CS2C_WishBottleView_Ack code */
        code?: (pbmsg.CS2C_WishBottleView_Ack.AckCode|null);

        /** CS2C_WishBottleView_Ack bottle */
        bottle?: (pbmsg.IWishBottleInfo|null);
    }

    /** Represents a CS2C_WishBottleView_Ack. */
    class CS2C_WishBottleView_Ack implements ICS2C_WishBottleView_Ack {

        /**
         * Constructs a new CS2C_WishBottleView_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleView_Ack);

        /** CS2C_WishBottleView_Ack code. */
        public code: pbmsg.CS2C_WishBottleView_Ack.AckCode;

        /** CS2C_WishBottleView_Ack bottle. */
        public bottle?: (pbmsg.IWishBottleInfo|null);

        /**
         * Encodes the specified CS2C_WishBottleView_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleView_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleView_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleView_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleView_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleView_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleView_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleView_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleView_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1319
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a C2CS_WishBottleLike. */
    interface IC2CS_WishBottleLike {

        /** C2CS_WishBottleLike bottleId */
        bottleId?: (string|null);
    }

    /** Represents a C2CS_WishBottleLike. */
    class C2CS_WishBottleLike implements IC2CS_WishBottleLike {

        /**
         * Constructs a new C2CS_WishBottleLike.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleLike);

        /** C2CS_WishBottleLike bottleId. */
        public bottleId: string;

        /**
         * Encodes the specified C2CS_WishBottleLike message. Does not implicitly {@link pbmsg.C2CS_WishBottleLike.verify|verify} messages.
         * @param m C2CS_WishBottleLike message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleLike, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleLike message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleLike
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleLike;

        /**
         * Gets the default type url for C2CS_WishBottleLike
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleLike {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1320
        }
    }

    /** Properties of a CS2C_WishBottleLike_Ack. */
    interface ICS2C_WishBottleLike_Ack {

        /** CS2C_WishBottleLike_Ack code */
        code?: (pbmsg.CS2C_WishBottleLike_Ack.AckCode|null);

        /** CS2C_WishBottleLike_Ack currLikeNum */
        currLikeNum?: (number|null);
    }

    /** Represents a CS2C_WishBottleLike_Ack. */
    class CS2C_WishBottleLike_Ack implements ICS2C_WishBottleLike_Ack {

        /**
         * Constructs a new CS2C_WishBottleLike_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleLike_Ack);

        /** CS2C_WishBottleLike_Ack code. */
        public code: pbmsg.CS2C_WishBottleLike_Ack.AckCode;

        /** CS2C_WishBottleLike_Ack currLikeNum. */
        public currLikeNum: number;

        /**
         * Encodes the specified CS2C_WishBottleLike_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleLike_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleLike_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleLike_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleLike_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleLike_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleLike_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleLike_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleLike_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1321
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            AlreadyLiked = 3
        }
    }

    /** Properties of a C2CS_WishBottleComment. */
    interface IC2CS_WishBottleComment {

        /** C2CS_WishBottleComment bottleId */
        bottleId?: (string|null);

        /** C2CS_WishBottleComment content */
        content?: (string|null);
    }

    /** Represents a C2CS_WishBottleComment. */
    class C2CS_WishBottleComment implements IC2CS_WishBottleComment {

        /**
         * Constructs a new C2CS_WishBottleComment.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleComment);

        /** C2CS_WishBottleComment bottleId. */
        public bottleId: string;

        /** C2CS_WishBottleComment content. */
        public content: string;

        /**
         * Encodes the specified C2CS_WishBottleComment message. Does not implicitly {@link pbmsg.C2CS_WishBottleComment.verify|verify} messages.
         * @param m C2CS_WishBottleComment message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleComment, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleComment message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleComment
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleComment;

        /**
         * Gets the default type url for C2CS_WishBottleComment
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleComment {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1322
        }
    }

    /** Properties of a CS2C_WishBottleComment_Ack. */
    interface ICS2C_WishBottleComment_Ack {

        /** CS2C_WishBottleComment_Ack code */
        code?: (pbmsg.CS2C_WishBottleComment_Ack.AckCode|null);

        /** CS2C_WishBottleComment_Ack bottle */
        bottle?: (pbmsg.IWishBottleInfo|null);

        /** CS2C_WishBottleComment_Ack items */
        items?: (pbmsg.IItem[]|null);
    }

    /** Represents a CS2C_WishBottleComment_Ack. */
    class CS2C_WishBottleComment_Ack implements ICS2C_WishBottleComment_Ack {

        /**
         * Constructs a new CS2C_WishBottleComment_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleComment_Ack);

        /** CS2C_WishBottleComment_Ack code. */
        public code: pbmsg.CS2C_WishBottleComment_Ack.AckCode;

        /** CS2C_WishBottleComment_Ack bottle. */
        public bottle?: (pbmsg.IWishBottleInfo|null);

        /** CS2C_WishBottleComment_Ack items. */
        public items: pbmsg.IItem[];

        /**
         * Encodes the specified CS2C_WishBottleComment_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleComment_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleComment_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleComment_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleComment_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleComment_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleComment_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleComment_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleComment_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1323
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            TooLong = 3,
            Moderation = 4,
            MaxComment = 5
        }
    }

    /** Properties of a C2CS_WishBottleDelete. */
    interface IC2CS_WishBottleDelete {

        /** C2CS_WishBottleDelete bottleId */
        bottleId?: (string|null);
    }

    /** Represents a C2CS_WishBottleDelete. */
    class C2CS_WishBottleDelete implements IC2CS_WishBottleDelete {

        /**
         * Constructs a new C2CS_WishBottleDelete.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_WishBottleDelete);

        /** C2CS_WishBottleDelete bottleId. */
        public bottleId: string;

        /**
         * Encodes the specified C2CS_WishBottleDelete message. Does not implicitly {@link pbmsg.C2CS_WishBottleDelete.verify|verify} messages.
         * @param m C2CS_WishBottleDelete message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_WishBottleDelete, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_WishBottleDelete message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_WishBottleDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_WishBottleDelete;

        /**
         * Gets the default type url for C2CS_WishBottleDelete
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_WishBottleDelete {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1324
        }
    }

    /** Properties of a CS2C_WishBottleDelete_Ack. */
    interface ICS2C_WishBottleDelete_Ack {

        /** CS2C_WishBottleDelete_Ack code */
        code?: (pbmsg.CS2C_WishBottleDelete_Ack.AckCode|null);
    }

    /** Represents a CS2C_WishBottleDelete_Ack. */
    class CS2C_WishBottleDelete_Ack implements ICS2C_WishBottleDelete_Ack {

        /**
         * Constructs a new CS2C_WishBottleDelete_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_WishBottleDelete_Ack);

        /** CS2C_WishBottleDelete_Ack code. */
        public code: pbmsg.CS2C_WishBottleDelete_Ack.AckCode;

        /**
         * Encodes the specified CS2C_WishBottleDelete_Ack message. Does not implicitly {@link pbmsg.CS2C_WishBottleDelete_Ack.verify|verify} messages.
         * @param m CS2C_WishBottleDelete_Ack message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_WishBottleDelete_Ack, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_WishBottleDelete_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleDelete_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_WishBottleDelete_Ack;

        /**
         * Gets the default type url for CS2C_WishBottleDelete_Ack
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_WishBottleDelete_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1325
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }
    }

    /** Properties of a CS2CS_WishBottleUpdate. */
    interface ICS2CS_WishBottleUpdate {

        /** CS2CS_WishBottleUpdate uid */
        uid?: (string|null);

        /** CS2CS_WishBottleUpdate bottleId */
        bottleId?: (string|null);
    }

    /** Represents a CS2CS_WishBottleUpdate. */
    class CS2CS_WishBottleUpdate implements ICS2CS_WishBottleUpdate {

        /**
         * Constructs a new CS2CS_WishBottleUpdate.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2CS_WishBottleUpdate);

        /** CS2CS_WishBottleUpdate uid. */
        public uid: string;

        /** CS2CS_WishBottleUpdate bottleId. */
        public bottleId: string;

        /**
         * Encodes the specified CS2CS_WishBottleUpdate message. Does not implicitly {@link pbmsg.CS2CS_WishBottleUpdate.verify|verify} messages.
         * @param m CS2CS_WishBottleUpdate message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2CS_WishBottleUpdate, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2CS_WishBottleUpdate message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2CS_WishBottleUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2CS_WishBottleUpdate;

        /**
         * Gets the default type url for CS2CS_WishBottleUpdate
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2CS_WishBottleUpdate {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1326
        }
    }

    /** Properties of a CS2C_SyncWishBottleBaseInfo. */
    interface ICS2C_SyncWishBottleBaseInfo {

        /** CS2C_SyncWishBottleBaseInfo isMy */
        isMy?: (boolean|null);

        /** CS2C_SyncWishBottleBaseInfo bottle */
        bottle?: (pbmsg.IWishBottleBaseInfo|null);
    }

    /** Represents a CS2C_SyncWishBottleBaseInfo. */
    class CS2C_SyncWishBottleBaseInfo implements ICS2C_SyncWishBottleBaseInfo {

        /**
         * Constructs a new CS2C_SyncWishBottleBaseInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_SyncWishBottleBaseInfo);

        /** CS2C_SyncWishBottleBaseInfo isMy. */
        public isMy: boolean;

        /** CS2C_SyncWishBottleBaseInfo bottle. */
        public bottle?: (pbmsg.IWishBottleBaseInfo|null);

        /**
         * Encodes the specified CS2C_SyncWishBottleBaseInfo message. Does not implicitly {@link pbmsg.CS2C_SyncWishBottleBaseInfo.verify|verify} messages.
         * @param m CS2C_SyncWishBottleBaseInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_SyncWishBottleBaseInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_SyncWishBottleBaseInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_SyncWishBottleBaseInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_SyncWishBottleBaseInfo;

        /**
         * Gets the default type url for CS2C_SyncWishBottleBaseInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_SyncWishBottleBaseInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1327
        }
    }

    /** Properties of a CS2C_SyncWishBottleInfo. */
    interface ICS2C_SyncWishBottleInfo {

        /** CS2C_SyncWishBottleInfo bottle */
        bottle?: (pbmsg.IWishBottleInfo|null);
    }

    /** Represents a CS2C_SyncWishBottleInfo. */
    class CS2C_SyncWishBottleInfo implements ICS2C_SyncWishBottleInfo {

        /**
         * Constructs a new CS2C_SyncWishBottleInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_SyncWishBottleInfo);

        /** CS2C_SyncWishBottleInfo bottle. */
        public bottle?: (pbmsg.IWishBottleInfo|null);

        /**
         * Encodes the specified CS2C_SyncWishBottleInfo message. Does not implicitly {@link pbmsg.CS2C_SyncWishBottleInfo.verify|verify} messages.
         * @param m CS2C_SyncWishBottleInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_SyncWishBottleInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_SyncWishBottleInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_SyncWishBottleInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_SyncWishBottleInfo;

        /**
         * Gets the default type url for CS2C_SyncWishBottleInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_SyncWishBottleInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1328
        }
    }

    /** Properties of a C2CS_SendWorldChatMsg. */
    interface IC2CS_SendWorldChatMsg {

        /** C2CS_SendWorldChatMsg msgType */
        msgType?: (pbmsg.EChatMsgT|null);

        /** C2CS_SendWorldChatMsg content */
        content?: (string|null);
    }

    /** Represents a C2CS_SendWorldChatMsg. */
    class C2CS_SendWorldChatMsg implements IC2CS_SendWorldChatMsg {

        /**
         * Constructs a new C2CS_SendWorldChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_SendWorldChatMsg);

        /** C2CS_SendWorldChatMsg msgType. */
        public msgType: pbmsg.EChatMsgT;

        /** C2CS_SendWorldChatMsg content. */
        public content: string;

        /**
         * Encodes the specified C2CS_SendWorldChatMsg message. Does not implicitly {@link pbmsg.C2CS_SendWorldChatMsg.verify|verify} messages.
         * @param m C2CS_SendWorldChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_SendWorldChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_SendWorldChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_SendWorldChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_SendWorldChatMsg;

        /**
         * Gets the default type url for C2CS_SendWorldChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_SendWorldChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1330
        }
    }

    /** Properties of a CS2C_SendWorldChatMsgAck. */
    interface ICS2C_SendWorldChatMsgAck {

        /** CS2C_SendWorldChatMsgAck code */
        code?: (pbmsg.CS2C_SendWorldChatMsgAck.AckCode|null);

        /** CS2C_SendWorldChatMsgAck msg */
        msg?: (pbmsg.IChatMsgInfo|null);
    }

    /** Represents a CS2C_SendWorldChatMsgAck. */
    class CS2C_SendWorldChatMsgAck implements ICS2C_SendWorldChatMsgAck {

        /**
         * Constructs a new CS2C_SendWorldChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_SendWorldChatMsgAck);

        /** CS2C_SendWorldChatMsgAck code. */
        public code: pbmsg.CS2C_SendWorldChatMsgAck.AckCode;

        /** CS2C_SendWorldChatMsgAck msg. */
        public msg?: (pbmsg.IChatMsgInfo|null);

        /**
         * Encodes the specified CS2C_SendWorldChatMsgAck message. Does not implicitly {@link pbmsg.CS2C_SendWorldChatMsgAck.verify|verify} messages.
         * @param m CS2C_SendWorldChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_SendWorldChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_SendWorldChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_SendWorldChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_SendWorldChatMsgAck;

        /**
         * Gets the default type url for CS2C_SendWorldChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_SendWorldChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1331
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ChatTooFast = 2,
            NoChance = 3,
            Sensitive = 4,
            Muted = 5
        }
    }

    /** Properties of a C2CS_GetHistoryWorldChatMsg. */
    interface IC2CS_GetHistoryWorldChatMsg {

        /** C2CS_GetHistoryWorldChatMsg sendTime */
        sendTime?: (number|null);

        /** C2CS_GetHistoryWorldChatMsg fid */
        fid?: (string|null);

        /** C2CS_GetHistoryWorldChatMsg index */
        index?: (number|null);
    }

    /** Represents a C2CS_GetHistoryWorldChatMsg. */
    class C2CS_GetHistoryWorldChatMsg implements IC2CS_GetHistoryWorldChatMsg {

        /**
         * Constructs a new C2CS_GetHistoryWorldChatMsg.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IC2CS_GetHistoryWorldChatMsg);

        /** C2CS_GetHistoryWorldChatMsg sendTime. */
        public sendTime: number;

        /** C2CS_GetHistoryWorldChatMsg fid. */
        public fid: string;

        /** C2CS_GetHistoryWorldChatMsg index. */
        public index: number;

        /**
         * Encodes the specified C2CS_GetHistoryWorldChatMsg message. Does not implicitly {@link pbmsg.C2CS_GetHistoryWorldChatMsg.verify|verify} messages.
         * @param m C2CS_GetHistoryWorldChatMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IC2CS_GetHistoryWorldChatMsg, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a C2CS_GetHistoryWorldChatMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns C2CS_GetHistoryWorldChatMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.C2CS_GetHistoryWorldChatMsg;

        /**
         * Gets the default type url for C2CS_GetHistoryWorldChatMsg
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace C2CS_GetHistoryWorldChatMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1332
        }
    }

    /** Properties of a CS2C_GetHistoryWorldChatMsgAck. */
    interface ICS2C_GetHistoryWorldChatMsgAck {

        /** CS2C_GetHistoryWorldChatMsgAck code */
        code?: (pbmsg.CS2C_GetHistoryWorldChatMsgAck.AckCode|null);

        /** CS2C_GetHistoryWorldChatMsgAck msgs */
        msgs?: (pbmsg.IChatMsgInfo[]|null);
    }

    /** Represents a CS2C_GetHistoryWorldChatMsgAck. */
    class CS2C_GetHistoryWorldChatMsgAck implements ICS2C_GetHistoryWorldChatMsgAck {

        /**
         * Constructs a new CS2C_GetHistoryWorldChatMsgAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICS2C_GetHistoryWorldChatMsgAck);

        /** CS2C_GetHistoryWorldChatMsgAck code. */
        public code: pbmsg.CS2C_GetHistoryWorldChatMsgAck.AckCode;

        /** CS2C_GetHistoryWorldChatMsgAck msgs. */
        public msgs: pbmsg.IChatMsgInfo[];

        /**
         * Encodes the specified CS2C_GetHistoryWorldChatMsgAck message. Does not implicitly {@link pbmsg.CS2C_GetHistoryWorldChatMsgAck.verify|verify} messages.
         * @param m CS2C_GetHistoryWorldChatMsgAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICS2C_GetHistoryWorldChatMsgAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CS2C_GetHistoryWorldChatMsgAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_GetHistoryWorldChatMsgAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.CS2C_GetHistoryWorldChatMsgAck;

        /**
         * Gets the default type url for CS2C_GetHistoryWorldChatMsgAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace CS2C_GetHistoryWorldChatMsgAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1333
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a UserTeleportReqInfo. */
    interface IUserTeleportReqInfo {

        /** UserTeleportReqInfo targetCoord */
        targetCoord?: (pbmsg.ICoord|null);
    }

    /** Represents a UserTeleportReqInfo. */
    class UserTeleportReqInfo implements IUserTeleportReqInfo {

        /**
         * Constructs a new UserTeleportReqInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserTeleportReqInfo);

        /** UserTeleportReqInfo targetCoord. */
        public targetCoord?: (pbmsg.ICoord|null);

        /**
         * Encodes the specified UserTeleportReqInfo message. Does not implicitly {@link pbmsg.UserTeleportReqInfo.verify|verify} messages.
         * @param m UserTeleportReqInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserTeleportReqInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserTeleportReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserTeleportReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserTeleportReqInfo;

        /**
         * Gets the default type url for UserTeleportReqInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserTeleportReqInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1334
        }
    }

    /** Properties of a UserTeleportAckInfo. */
    interface IUserTeleportAckInfo {

        /** UserTeleportAckInfo code */
        code?: (pbmsg.UserTeleportAckInfo.AckCode|null);

        /** UserTeleportAckInfo mapInfo */
        mapInfo?: (pbmsg.IWorldNodeData[]|null);

        /** UserTeleportAckInfo curCoord */
        curCoord?: (pbmsg.ICoord|null);

        /** UserTeleportAckInfo teleportTickets */
        teleportTickets?: (number|null);
    }

    /** Represents a UserTeleportAckInfo. */
    class UserTeleportAckInfo implements IUserTeleportAckInfo {

        /**
         * Constructs a new UserTeleportAckInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserTeleportAckInfo);

        /** UserTeleportAckInfo code. */
        public code: pbmsg.UserTeleportAckInfo.AckCode;

        /** UserTeleportAckInfo mapInfo. */
        public mapInfo: pbmsg.IWorldNodeData[];

        /** UserTeleportAckInfo curCoord. */
        public curCoord?: (pbmsg.ICoord|null);

        /** UserTeleportAckInfo teleportTickets. */
        public teleportTickets: number;

        /**
         * Encodes the specified UserTeleportAckInfo message. Does not implicitly {@link pbmsg.UserTeleportAckInfo.verify|verify} messages.
         * @param m UserTeleportAckInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserTeleportAckInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserTeleportAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserTeleportAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserTeleportAckInfo;

        /**
         * Gets the default type url for UserTeleportAckInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserTeleportAckInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1335
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            ErrPos = 1,
            ErrState = 2,
            PosNotAdjoining = 3,
            NotEnoughTickets = 4,
            TooManyPlayers = 5
        }
    }

    /** Properties of a RequestNearByNtfInfo. */
    interface IRequestNearByNtfInfo {
    }

    /** Represents a RequestNearByNtfInfo. */
    class RequestNearByNtfInfo implements IRequestNearByNtfInfo {

        /**
         * Constructs a new RequestNearByNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRequestNearByNtfInfo);

        /**
         * Encodes the specified RequestNearByNtfInfo message. Does not implicitly {@link pbmsg.RequestNearByNtfInfo.verify|verify} messages.
         * @param m RequestNearByNtfInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRequestNearByNtfInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RequestNearByNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RequestNearByNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RequestNearByNtfInfo;

        /**
         * Gets the default type url for RequestNearByNtfInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace RequestNearByNtfInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1336
        }
    }

    /** Properties of an Item. */
    interface IItem {

        /** Item ItemUid */
        ItemUid?: (string|null);

        /** Item ItemId */
        ItemId?: (number|null);

        /** Item ItemCount */
        ItemCount?: (number|null);

        /** Item CreateTime */
        CreateTime?: (number|null);

        /** Item Reason */
        Reason?: (string|null);

        /** Item ItemType */
        ItemType?: (number|null);
    }

    /** Represents an Item. */
    class Item implements IItem {

        /**
         * Constructs a new Item.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IItem);

        /** Item ItemUid. */
        public ItemUid: string;

        /** Item ItemId. */
        public ItemId: number;

        /** Item ItemCount. */
        public ItemCount: number;

        /** Item CreateTime. */
        public CreateTime: number;

        /** Item Reason. */
        public Reason: string;

        /** Item ItemType. */
        public ItemType: number;

        /**
         * Encodes the specified Item message. Does not implicitly {@link pbmsg.Item.verify|verify} messages.
         * @param m Item message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IItem, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Item message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Item
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.Item;

        /**
         * Gets the default type url for Item
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a WorldNodeData. */
    interface IWorldNodeData {

        /** WorldNodeData nodeCoord */
        nodeCoord?: (pbmsg.ICoord|null);

        /** WorldNodeData province */
        province?: (number|null);

        /** WorldNodeData discovery */
        discovery?: (number|null);

        /** WorldNodeData cityId */
        cityId?: (number|null);
    }

    /** Represents a WorldNodeData. */
    class WorldNodeData implements IWorldNodeData {

        /**
         * Constructs a new WorldNodeData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IWorldNodeData);

        /** WorldNodeData nodeCoord. */
        public nodeCoord?: (pbmsg.ICoord|null);

        /** WorldNodeData province. */
        public province: number;

        /** WorldNodeData discovery. */
        public discovery: number;

        /** WorldNodeData cityId. */
        public cityId: number;

        /**
         * Encodes the specified WorldNodeData message. Does not implicitly {@link pbmsg.WorldNodeData.verify|verify} messages.
         * @param m WorldNodeData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IWorldNodeData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WorldNodeData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns WorldNodeData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.WorldNodeData;

        /**
         * Gets the default type url for WorldNodeData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GiftData. */
    interface IGiftData {

        /** GiftData giftType */
        giftType?: (number|null);

        /** GiftData giftId */
        giftId?: (number|null);

        /** GiftData curCoord */
        curCoord?: (pbmsg.ICoord|null);

        /** GiftData giftState */
        giftState?: (pbmsg.GiftData.GiftState|null);

        /** GiftData owner */
        owner?: (pbmsg.IUserShowData|null);

        /** GiftData giftUid */
        giftUid?: (string|null);

        /** GiftData day */
        day?: (number|null);

        /** GiftData endTime */
        endTime?: (number|null);

        /** GiftData forbidHelp */
        forbidHelp?: (boolean|null);
    }

    /** Represents a GiftData. */
    class GiftData implements IGiftData {

        /**
         * Constructs a new GiftData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGiftData);

        /** GiftData giftType. */
        public giftType: number;

        /** GiftData giftId. */
        public giftId: number;

        /** GiftData curCoord. */
        public curCoord?: (pbmsg.ICoord|null);

        /** GiftData giftState. */
        public giftState: pbmsg.GiftData.GiftState;

        /** GiftData owner. */
        public owner?: (pbmsg.IUserShowData|null);

        /** GiftData giftUid. */
        public giftUid: string;

        /** GiftData day. */
        public day: number;

        /** GiftData endTime. */
        public endTime: number;

        /** GiftData forbidHelp. */
        public forbidHelp: boolean;

        /**
         * Encodes the specified GiftData message. Does not implicitly {@link pbmsg.GiftData.verify|verify} messages.
         * @param m GiftData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGiftData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GiftData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GiftData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GiftData;

        /**
         * Gets the default type url for GiftData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GiftData {

        /** GiftState enum. */
        enum GiftState {
            Invalid = 0,
            OwnerLess = 1,
            Occupied = 2,
            Completed = 3
        }
    }

    /** Properties of a UserShowData. */
    interface IUserShowData {

        /** UserShowData uid */
        uid?: (string|null);

        /** UserShowData icon */
        icon?: (string|null);

        /** UserShowData title */
        title?: (number|null);

        /** UserShowData skin */
        skin?: (number|null);

        /** UserShowData friendly */
        friendly?: (number|null);

        /** UserShowData areaId */
        areaId?: (number|null);

        /** UserShowData nikeName */
        nikeName?: (string|null);

        /** UserShowData curState */
        curState?: (pbmsg.UserActiveData.State|null);

        /** UserShowData adCode */
        adCode?: (string|null);

        /** UserShowData fid */
        fid?: (string|null);
    }

    /** Represents a UserShowData. */
    class UserShowData implements IUserShowData {

        /**
         * Constructs a new UserShowData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserShowData);

        /** UserShowData uid. */
        public uid: string;

        /** UserShowData icon. */
        public icon: string;

        /** UserShowData title. */
        public title: number;

        /** UserShowData skin. */
        public skin: number;

        /** UserShowData friendly. */
        public friendly: number;

        /** UserShowData areaId. */
        public areaId: number;

        /** UserShowData nikeName. */
        public nikeName: string;

        /** UserShowData curState. */
        public curState: pbmsg.UserActiveData.State;

        /** UserShowData adCode. */
        public adCode: string;

        /** UserShowData fid. */
        public fid: string;

        /**
         * Encodes the specified UserShowData message. Does not implicitly {@link pbmsg.UserShowData.verify|verify} messages.
         * @param m UserShowData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserShowData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserShowData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserShowData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserShowData;

        /**
         * Gets the default type url for UserShowData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UserActionData. */
    interface IUserActionData {

        /** UserActionData user */
        user?: (pbmsg.IUserShowData|null);

        /** UserActionData actionType */
        actionType?: (pbmsg.UserActionData.Action|null);

        /** UserActionData curCoord */
        curCoord?: (pbmsg.ICoord|null);

        /** UserActionData oldCoord */
        oldCoord?: (pbmsg.ICoord|null);
    }

    /** Represents a UserActionData. */
    class UserActionData implements IUserActionData {

        /**
         * Constructs a new UserActionData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserActionData);

        /** UserActionData user. */
        public user?: (pbmsg.IUserShowData|null);

        /** UserActionData actionType. */
        public actionType: pbmsg.UserActionData.Action;

        /** UserActionData curCoord. */
        public curCoord?: (pbmsg.ICoord|null);

        /** UserActionData oldCoord. */
        public oldCoord?: (pbmsg.ICoord|null);

        /**
         * Encodes the specified UserActionData message. Does not implicitly {@link pbmsg.UserActionData.verify|verify} messages.
         * @param m UserActionData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserActionData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserActionData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserActionData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserActionData;

        /**
         * Gets the default type url for UserActionData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserActionData {

        /** Action enum. */
        enum Action {
            Invalid = 0,
            Online = 1,
            Outline = 2,
            Move = 3
        }
    }

    /** Properties of a UserActiveData. */
    interface IUserActiveData {

        /** UserActiveData uid */
        uid?: (string|null);

        /** UserActiveData icon */
        icon?: (string|null);

        /** UserActiveData title */
        title?: (number|null);

        /** UserActiveData skin */
        skin?: (number|null);

        /** UserActiveData friendly */
        friendly?: (number|null);

        /** UserActiveData curCoord */
        curCoord?: (pbmsg.ICoord|null);

        /** UserActiveData curState */
        curState?: (pbmsg.UserActiveData.State|null);

        /** UserActiveData areaId */
        areaId?: (number|null);

        /** UserActiveData nikeName */
        nikeName?: (string|null);

        /** UserActiveData phone */
        phone?: (number|null);

        /** UserActiveData collectAwards */
        collectAwards?: (string[]|null);

        /** UserActiveData helpCount */
        helpCount?: (number|null);

        /** UserActiveData lastTime */
        lastTime?: (number|null);

        /** UserActiveData skinIds */
        skinIds?: (number[]|null);

        /** UserActiveData adCode */
        adCode?: (string|null);

        /** UserActiveData fid */
        fid?: (string|null);

        /** UserActiveData teleportTickets */
        teleportTickets?: (number|null);
    }

    /** Represents a UserActiveData. */
    class UserActiveData implements IUserActiveData {

        /**
         * Constructs a new UserActiveData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserActiveData);

        /** UserActiveData uid. */
        public uid: string;

        /** UserActiveData icon. */
        public icon: string;

        /** UserActiveData title. */
        public title: number;

        /** UserActiveData skin. */
        public skin: number;

        /** UserActiveData friendly. */
        public friendly: number;

        /** UserActiveData curCoord. */
        public curCoord?: (pbmsg.ICoord|null);

        /** UserActiveData curState. */
        public curState: pbmsg.UserActiveData.State;

        /** UserActiveData areaId. */
        public areaId: number;

        /** UserActiveData nikeName. */
        public nikeName: string;

        /** UserActiveData phone. */
        public phone: number;

        /** UserActiveData collectAwards. */
        public collectAwards: string[];

        /** UserActiveData helpCount. */
        public helpCount: number;

        /** UserActiveData lastTime. */
        public lastTime: number;

        /** UserActiveData skinIds. */
        public skinIds: number[];

        /** UserActiveData adCode. */
        public adCode: string;

        /** UserActiveData fid. */
        public fid: string;

        /** UserActiveData teleportTickets. */
        public teleportTickets: number;

        /**
         * Encodes the specified UserActiveData message. Does not implicitly {@link pbmsg.UserActiveData.verify|verify} messages.
         * @param m UserActiveData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserActiveData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserActiveData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserActiveData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserActiveData;

        /**
         * Gets the default type url for UserActiveData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace UserActiveData {

        /** State enum. */
        enum State {
            Free = 0,
            BindGift = 1,
            Complete = 2
        }
    }

    /** Properties of a Coord. */
    interface ICoord {

        /** Coord x */
        x?: (number|null);

        /** Coord y */
        y?: (number|null);
    }

    /** Represents a Coord. */
    class Coord implements ICoord {

        /**
         * Constructs a new Coord.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ICoord);

        /** Coord x. */
        public x: number;

        /** Coord y. */
        public y: number;

        /**
         * Encodes the specified Coord message. Does not implicitly {@link pbmsg.Coord.verify|verify} messages.
         * @param m Coord message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ICoord, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Coord message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Coord
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.Coord;

        /**
         * Gets the default type url for Coord
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a UserTrendData. */
    interface IUserTrendData {

        /** UserTrendData eventId */
        eventId?: (number|null);

        /** UserTrendData name */
        name?: (string|null);

        /** UserTrendData createTime */
        createTime?: (number|null);

        /** UserTrendData state */
        state?: (number|null);

        /** UserTrendData eventUuid */
        eventUuid?: (string|null);

        /** UserTrendData nickName */
        nickName?: (string|null);

        /** UserTrendData headUrl */
        headUrl?: (string|null);

        /** UserTrendData awardInfo */
        awardInfo?: (string|null);
    }

    /** Represents a UserTrendData. */
    class UserTrendData implements IUserTrendData {

        /**
         * Constructs a new UserTrendData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IUserTrendData);

        /** UserTrendData eventId. */
        public eventId: number;

        /** UserTrendData name. */
        public name: string;

        /** UserTrendData createTime. */
        public createTime: number;

        /** UserTrendData state. */
        public state: number;

        /** UserTrendData eventUuid. */
        public eventUuid: string;

        /** UserTrendData nickName. */
        public nickName: string;

        /** UserTrendData headUrl. */
        public headUrl: string;

        /** UserTrendData awardInfo. */
        public awardInfo: string;

        /**
         * Encodes the specified UserTrendData message. Does not implicitly {@link pbmsg.UserTrendData.verify|verify} messages.
         * @param m UserTrendData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IUserTrendData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a UserTrendData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserTrendData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.UserTrendData;

        /**
         * Gets the default type url for UserTrendData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an Achievement. */
    interface IAchievement {

        /** Achievement curTitleId */
        curTitleId?: (number|null);

        /** Achievement stepsCount */
        stepsCount?: (number|null);

        /** Achievement friendly */
        friendly?: (number|null);

        /** Achievement passCount */
        passCount?: (number|null);

        /** Achievement transArea */
        transArea?: (number|null);
    }

    /** Represents an Achievement. */
    class Achievement implements IAchievement {

        /**
         * Constructs a new Achievement.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAchievement);

        /** Achievement curTitleId. */
        public curTitleId: number;

        /** Achievement stepsCount. */
        public stepsCount: number;

        /** Achievement friendly. */
        public friendly: number;

        /** Achievement passCount. */
        public passCount: number;

        /** Achievement transArea. */
        public transArea: number;

        /**
         * Encodes the specified Achievement message. Does not implicitly {@link pbmsg.Achievement.verify|verify} messages.
         * @param m Achievement message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAchievement, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Achievement message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Achievement
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.Achievement;

        /**
         * Gets the default type url for Achievement
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a TitleData. */
    interface ITitleData {

        /** TitleData titleId */
        titleId?: (number|null);

        /** TitleData reachedCount */
        reachedCount?: (number|null);
    }

    /** Represents a TitleData. */
    class TitleData implements ITitleData {

        /**
         * Constructs a new TitleData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ITitleData);

        /** TitleData titleId. */
        public titleId: number;

        /** TitleData reachedCount. */
        public reachedCount: number;

        /**
         * Encodes the specified TitleData message. Does not implicitly {@link pbmsg.TitleData.verify|verify} messages.
         * @param m TitleData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ITitleData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TitleData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns TitleData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.TitleData;

        /**
         * Gets the default type url for TitleData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a NodeUserData. */
    interface INodeUserData {

        /** NodeUserData nodeCoord */
        nodeCoord?: (pbmsg.ICoord|null);

        /** NodeUserData UserCount */
        UserCount?: (number|null);

        /** NodeUserData users */
        users?: (pbmsg.IUserShowData[]|null);
    }

    /** Represents a NodeUserData. */
    class NodeUserData implements INodeUserData {

        /**
         * Constructs a new NodeUserData.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.INodeUserData);

        /** NodeUserData nodeCoord. */
        public nodeCoord?: (pbmsg.ICoord|null);

        /** NodeUserData UserCount. */
        public UserCount: number;

        /** NodeUserData users. */
        public users: pbmsg.IUserShowData[];

        /**
         * Encodes the specified NodeUserData message. Does not implicitly {@link pbmsg.NodeUserData.verify|verify} messages.
         * @param m NodeUserData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.INodeUserData, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NodeUserData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns NodeUserData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.NodeUserData;

        /**
         * Gets the default type url for NodeUserData
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of an AwardInfo. */
    interface IAwardInfo {

        /** AwardInfo awardId */
        awardId?: (number|null);

        /** AwardInfo awardType */
        awardType?: (number|null);

        /** AwardInfo awardCount */
        awardCount?: (number|null);
    }

    /** Represents an AwardInfo. */
    class AwardInfo implements IAwardInfo {

        /**
         * Constructs a new AwardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IAwardInfo);

        /** AwardInfo awardId. */
        public awardId: number;

        /** AwardInfo awardType. */
        public awardType: number;

        /** AwardInfo awardCount. */
        public awardCount: number;

        /**
         * Encodes the specified AwardInfo message. Does not implicitly {@link pbmsg.AwardInfo.verify|verify} messages.
         * @param m AwardInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IAwardInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an AwardInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns AwardInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.AwardInfo;

        /**
         * Gets the default type url for AwardInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GameOverResp. */
    interface IGameOverResp {

        /** GameOverResp win */
        win?: (boolean|null);

        /** GameOverResp rewardId */
        rewardId?: (number|null);

        /** GameOverResp rewardType */
        rewardType?: (pbmsg.GameOverResp.RewardType|null);

        /** GameOverResp awardList */
        awardList?: (pbmsg.IAwardInfo[]|null);

        /** GameOverResp worldFullSkinMail */
        worldFullSkinMail?: (pbmsg.IWorldFullSkinInfo|null);
    }

    /** Represents a GameOverResp. */
    class GameOverResp implements IGameOverResp {

        /**
         * Constructs a new GameOverResp.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGameOverResp);

        /** GameOverResp win. */
        public win: boolean;

        /** GameOverResp rewardId. */
        public rewardId: number;

        /** GameOverResp rewardType. */
        public rewardType: pbmsg.GameOverResp.RewardType;

        /** GameOverResp awardList. */
        public awardList: pbmsg.IAwardInfo[];

        /** GameOverResp worldFullSkinMail. */
        public worldFullSkinMail?: (pbmsg.IWorldFullSkinInfo|null);

        /**
         * Encodes the specified GameOverResp message. Does not implicitly {@link pbmsg.GameOverResp.verify|verify} messages.
         * @param m GameOverResp message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGameOverResp, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GameOverResp message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GameOverResp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GameOverResp;

        /**
         * Gets the default type url for GameOverResp
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GameOverResp {

        /** RewardType enum. */
        enum RewardType {
            Invalid = 0,
            Skin = 1,
            Money = 2,
            Item = 3,
            TopicSkin = 4
        }
    }

    /** Properties of a WorldFullSkinInfo. */
    interface IWorldFullSkinInfo {

        /** WorldFullSkinInfo uid */
        uid?: (string|null);

        /** WorldFullSkinInfo flag */
        flag?: (number|null);
    }

    /** Represents a WorldFullSkinInfo. */
    class WorldFullSkinInfo implements IWorldFullSkinInfo {

        /**
         * Constructs a new WorldFullSkinInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IWorldFullSkinInfo);

        /** WorldFullSkinInfo uid. */
        public uid: string;

        /** WorldFullSkinInfo flag. */
        public flag: number;

        /**
         * Encodes the specified WorldFullSkinInfo message. Does not implicitly {@link pbmsg.WorldFullSkinInfo.verify|verify} messages.
         * @param m WorldFullSkinInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IWorldFullSkinInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a WorldFullSkinInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns WorldFullSkinInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.WorldFullSkinInfo;

        /**
         * Gets the default type url for WorldFullSkinInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a RedDotInfo. */
    interface IRedDotInfo {

        /** RedDotInfo funcType */
        funcType?: (string|null);

        /** RedDotInfo Uuids */
        Uuids?: (string[]|null);
    }

    /** Represents a RedDotInfo. */
    class RedDotInfo implements IRedDotInfo {

        /**
         * Constructs a new RedDotInfo.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IRedDotInfo);

        /** RedDotInfo funcType. */
        public funcType: string;

        /** RedDotInfo Uuids. */
        public Uuids: string[];

        /**
         * Encodes the specified RedDotInfo message. Does not implicitly {@link pbmsg.RedDotInfo.verify|verify} messages.
         * @param m RedDotInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IRedDotInfo, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a RedDotInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RedDotInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.RedDotInfo;

        /**
         * Gets the default type url for RedDotInfo
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    /** Properties of a GetAnnualReportForBigWorld. */
    interface IGetAnnualReportForBigWorld {

        /** GetAnnualReportForBigWorld code */
        code?: (pbmsg.GetAnnualReportForBigWorld.AckCode|null);

        /** GetAnnualReportForBigWorld bigWorldMoveStepCount */
        bigWorldMoveStepCount?: (number|null);

        /** GetAnnualReportForBigWorld bigWorldHelpCount */
        bigWorldHelpCount?: (number|null);

        /** GetAnnualReportForBigWorld bigWorldHelpedCount */
        bigWorldHelpedCount?: (number|null);

        /** GetAnnualReportForBigWorld titleIds */
        titleIds?: (number[]|null);
    }

    /** Represents a GetAnnualReportForBigWorld. */
    class GetAnnualReportForBigWorld implements IGetAnnualReportForBigWorld {

        /**
         * Constructs a new GetAnnualReportForBigWorld.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.IGetAnnualReportForBigWorld);

        /** GetAnnualReportForBigWorld code. */
        public code: pbmsg.GetAnnualReportForBigWorld.AckCode;

        /** GetAnnualReportForBigWorld bigWorldMoveStepCount. */
        public bigWorldMoveStepCount: number;

        /** GetAnnualReportForBigWorld bigWorldHelpCount. */
        public bigWorldHelpCount: number;

        /** GetAnnualReportForBigWorld bigWorldHelpedCount. */
        public bigWorldHelpedCount: number;

        /** GetAnnualReportForBigWorld titleIds. */
        public titleIds: number[];

        /**
         * Encodes the specified GetAnnualReportForBigWorld message. Does not implicitly {@link pbmsg.GetAnnualReportForBigWorld.verify|verify} messages.
         * @param m GetAnnualReportForBigWorld message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.IGetAnnualReportForBigWorld, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a GetAnnualReportForBigWorld message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GetAnnualReportForBigWorld
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.GetAnnualReportForBigWorld;

        /**
         * Gets the default type url for GetAnnualReportForBigWorld
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace GetAnnualReportForBigWorld {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a TeleportAck. */
    interface ITeleportAck {

        /** TeleportAck code */
        code?: (pbmsg.TeleportAck.AckCode|null);

        /** TeleportAck teleportTickets */
        teleportTickets?: (number|null);
    }

    /** Represents a TeleportAck. */
    class TeleportAck implements ITeleportAck {

        /**
         * Constructs a new TeleportAck.
         * @param [p] Properties to set
         */
        constructor(p?: pbmsg.ITeleportAck);

        /** TeleportAck code. */
        public code: pbmsg.TeleportAck.AckCode;

        /** TeleportAck teleportTickets. */
        public teleportTickets: number;

        /**
         * Encodes the specified TeleportAck message. Does not implicitly {@link pbmsg.TeleportAck.verify|verify} messages.
         * @param m TeleportAck message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: pbmsg.ITeleportAck, w?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TeleportAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns TeleportAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): pbmsg.TeleportAck;

        /**
         * Gets the default type url for TeleportAck
         * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns The default type url
         */
        public static getTypeUrl(typeUrlPrefix?: string): string;
    }

    namespace TeleportAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoTicket = 2
        }
    }
}
