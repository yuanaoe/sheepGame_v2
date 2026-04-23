/* eslint-disable @typescript-eslint/no-empty-interface */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace Server2Client. */
export namespace Server2Client {

    /** Properties of a RS2C_LoginSuccess. */
    interface IRS2C_LoginSuccess {

        /** RS2C_LoginSuccess code */
        code?: (Server2Client.RS2C_LoginSuccess.AckCode|null);
    }

    /** Represents a RS2C_LoginSuccess. */
    class RS2C_LoginSuccess implements IRS2C_LoginSuccess {

        /**
         * Constructs a new RS2C_LoginSuccess.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_LoginSuccess);

        /** RS2C_LoginSuccess code. */
        public code: Server2Client.RS2C_LoginSuccess.AckCode;

        /**
         * Decodes a RS2C_LoginSuccess message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_LoginSuccess
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_LoginSuccess;
    }

    namespace RS2C_LoginSuccess {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32000
        }

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            ActivityNotOpen = 2
        }
    }

    /** Properties of a RS2C_PlayerInfo. */
    interface IRS2C_PlayerInfo {

        /** RS2C_PlayerInfo code */
        code?: (Server2Client.RS2C_PlayerInfo.AckCode|null);

        /** RS2C_PlayerInfo playerInfo */
        playerInfo?: (common.IPlayerInfo|null);

        /** RS2C_PlayerInfo hasReward */
        hasReward?: (boolean|null);

        /** RS2C_PlayerInfo hasLog */
        hasLog?: (boolean|null);

        /** RS2C_PlayerInfo animals */
        animals?: (common.IAnimal[]|null);

        /** RS2C_PlayerInfo groundState */
        groundState?: (common.IGroundState|null);

        /** RS2C_PlayerInfo status */
        status?: (Server2Client.RS2C_PlayerInfo.PlayerStatus|null);

        /** RS2C_PlayerInfo planetId */
        planetId?: (string|null);

        /** RS2C_PlayerInfo planetName */
        planetName?: (string|null);

        /** RS2C_PlayerInfo planetLevel */
        planetLevel?: (number|null);

        /** RS2C_PlayerInfo planetExp */
        planetExp?: (number|null);

        /** RS2C_PlayerInfo planetMembers */
        planetMembers?: (number|null);

        /** RS2C_PlayerInfo score */
        score?: (number|null);

        /** RS2C_PlayerInfo mushroom */
        mushroom?: (number|null);
    }

    /** Represents a RS2C_PlayerInfo. */
    class RS2C_PlayerInfo implements IRS2C_PlayerInfo {

        /**
         * Constructs a new RS2C_PlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_PlayerInfo);

        /** RS2C_PlayerInfo code. */
        public code: Server2Client.RS2C_PlayerInfo.AckCode;

        /** RS2C_PlayerInfo playerInfo. */
        public playerInfo?: (common.IPlayerInfo|null);

        /** RS2C_PlayerInfo hasReward. */
        public hasReward: boolean;

        /** RS2C_PlayerInfo hasLog. */
        public hasLog: boolean;

        /** RS2C_PlayerInfo animals. */
        public animals: common.IAnimal[];

        /** RS2C_PlayerInfo groundState. */
        public groundState?: (common.IGroundState|null);

        /** RS2C_PlayerInfo status. */
        public status: Server2Client.RS2C_PlayerInfo.PlayerStatus;

        /** RS2C_PlayerInfo planetId. */
        public planetId: string;

        /** RS2C_PlayerInfo planetName. */
        public planetName: string;

        /** RS2C_PlayerInfo planetLevel. */
        public planetLevel: number;

        /** RS2C_PlayerInfo planetExp. */
        public planetExp: number;

        /** RS2C_PlayerInfo planetMembers. */
        public planetMembers: number;

        /** RS2C_PlayerInfo score. */
        public score: number;

        /** RS2C_PlayerInfo mushroom. */
        public mushroom: number;

        /**
         * Decodes a RS2C_PlayerInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_PlayerInfo;
    }

    namespace RS2C_PlayerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32001
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }

        /** PlayerStatus enum. */
        enum PlayerStatus {
            Err = 0,
            Guide = 1,
            Normal = 2
        }
    }

    /** Properties of a RS2C_ChangeCamp. */
    interface IRS2C_ChangeCamp {

        /** RS2C_ChangeCamp code */
        code?: (Server2Client.RS2C_ChangeCamp.AckCode|null);

        /** RS2C_ChangeCamp animals */
        animals?: (common.IAnimal[]|null);
    }

    /** Represents a RS2C_ChangeCamp. */
    class RS2C_ChangeCamp implements IRS2C_ChangeCamp {

        /**
         * Constructs a new RS2C_ChangeCamp.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_ChangeCamp);

        /** RS2C_ChangeCamp code. */
        public code: Server2Client.RS2C_ChangeCamp.AckCode;

        /** RS2C_ChangeCamp animals. */
        public animals: common.IAnimal[];

        /**
         * Decodes a RS2C_ChangeCamp message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_ChangeCamp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_ChangeCamp;
    }

    namespace RS2C_ChangeCamp {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32002
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LimitExceeded = 2,
            Occupied = 3,
            AttackLimit = 4,
            TooManyAttacker = 5
        }
    }

    /** Properties of a RS2C_SyncTrackState. */
    interface IRS2C_SyncTrackState {

        /** RS2C_SyncTrackState trackState */
        trackState?: (common.ITrackState|null);
    }

    /** Represents a RS2C_SyncTrackState. */
    class RS2C_SyncTrackState implements IRS2C_SyncTrackState {

        /**
         * Constructs a new RS2C_SyncTrackState.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_SyncTrackState);

        /** RS2C_SyncTrackState trackState. */
        public trackState?: (common.ITrackState|null);

        /**
         * Decodes a RS2C_SyncTrackState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_SyncTrackState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_SyncTrackState;
    }

    namespace RS2C_SyncTrackState {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32003
        }
    }

    /** Properties of a RS2C_SyncMultiTrackState. */
    interface IRS2C_SyncMultiTrackState {

        /** RS2C_SyncMultiTrackState tracks */
        tracks?: (common.ITrackState[]|null);
    }

    /** Represents a RS2C_SyncMultiTrackState. */
    class RS2C_SyncMultiTrackState implements IRS2C_SyncMultiTrackState {

        /**
         * Constructs a new RS2C_SyncMultiTrackState.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_SyncMultiTrackState);

        /** RS2C_SyncMultiTrackState tracks. */
        public tracks: common.ITrackState[];

        /**
         * Decodes a RS2C_SyncMultiTrackState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_SyncMultiTrackState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_SyncMultiTrackState;
    }

    namespace RS2C_SyncMultiTrackState {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32004
        }
    }

    /** Properties of a RS2C_SyncGroundState. */
    interface IRS2C_SyncGroundState {

        /** RS2C_SyncGroundState groundState */
        groundState?: (common.IGroundState|null);

        /** RS2C_SyncGroundState code */
        code?: (Server2Client.RS2C_SyncGroundState.AckCode|null);
    }

    /** Represents a RS2C_SyncGroundState. */
    class RS2C_SyncGroundState implements IRS2C_SyncGroundState {

        /**
         * Constructs a new RS2C_SyncGroundState.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_SyncGroundState);

        /** RS2C_SyncGroundState groundState. */
        public groundState?: (common.IGroundState|null);

        /** RS2C_SyncGroundState code. */
        public code: Server2Client.RS2C_SyncGroundState.AckCode;

        /**
         * Decodes a RS2C_SyncGroundState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_SyncGroundState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_SyncGroundState;
    }

    namespace RS2C_SyncGroundState {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32005
        }

        /** AckCode enum. */
        enum AckCode {
            Limit = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_PutItemsToTempBag. */
    interface IRS2C_PutItemsToTempBag {

        /** RS2C_PutItemsToTempBag itemsID */
        itemsID?: (number|null);

        /** RS2C_PutItemsToTempBag itemsCnt */
        itemsCnt?: (number|null);
    }

    /** Represents a RS2C_PutItemsToTempBag. */
    class RS2C_PutItemsToTempBag implements IRS2C_PutItemsToTempBag {

        /**
         * Constructs a new RS2C_PutItemsToTempBag.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_PutItemsToTempBag);

        /** RS2C_PutItemsToTempBag itemsID. */
        public itemsID: number;

        /** RS2C_PutItemsToTempBag itemsCnt. */
        public itemsCnt: number;

        /**
         * Decodes a RS2C_PutItemsToTempBag message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_PutItemsToTempBag
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_PutItemsToTempBag;
    }

    namespace RS2C_PutItemsToTempBag {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32006
        }
    }

    /** Properties of a RefreshedTrackInfo. */
    interface IRefreshedTrackInfo {

        /** RefreshedTrackInfo serialId */
        serialId?: (string|null);

        /** RefreshedTrackInfo idx */
        idx?: (number|null);

        /** RefreshedTrackInfo awardID */
        awardID?: (number|null);

        /** RefreshedTrackInfo exchangeCnt */
        exchangeCnt?: (number|null);

        /** RefreshedTrackInfo goalPoint */
        goalPoint?: (number|null);

        /** RefreshedTrackInfo currPoint */
        currPoint?: (number|null);

        /** RefreshedTrackInfo size */
        size?: (number|null);
    }

    /** Represents a RefreshedTrackInfo. */
    class RefreshedTrackInfo implements IRefreshedTrackInfo {

        /**
         * Constructs a new RefreshedTrackInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRefreshedTrackInfo);

        /** RefreshedTrackInfo serialId. */
        public serialId: string;

        /** RefreshedTrackInfo idx. */
        public idx: number;

        /** RefreshedTrackInfo awardID. */
        public awardID: number;

        /** RefreshedTrackInfo exchangeCnt. */
        public exchangeCnt: number;

        /** RefreshedTrackInfo goalPoint. */
        public goalPoint: number;

        /** RefreshedTrackInfo currPoint. */
        public currPoint: number;

        /** RefreshedTrackInfo size. */
        public size: number;

        /**
         * Decodes a RefreshedTrackInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RefreshedTrackInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RefreshedTrackInfo;
    }

    /** Properties of a RS2C_SyncRefreshedTracks. */
    interface IRS2C_SyncRefreshedTracks {

        /** RS2C_SyncRefreshedTracks code */
        code?: (common.AckCode|null);

        /** RS2C_SyncRefreshedTracks groundFid */
        groundFid?: (string|null);

        /** RS2C_SyncRefreshedTracks tracks */
        tracks?: (Server2Client.IRefreshedTrackInfo[]|null);

        /** RS2C_SyncRefreshedTracks RefreshTs */
        RefreshTs?: (number|null);

        /** RS2C_SyncRefreshedTracks RefreshCnt */
        RefreshCnt?: (number|null);
    }

    /** Represents a RS2C_SyncRefreshedTracks. */
    class RS2C_SyncRefreshedTracks implements IRS2C_SyncRefreshedTracks {

        /**
         * Constructs a new RS2C_SyncRefreshedTracks.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_SyncRefreshedTracks);

        /** RS2C_SyncRefreshedTracks code. */
        public code: common.AckCode;

        /** RS2C_SyncRefreshedTracks groundFid. */
        public groundFid: string;

        /** RS2C_SyncRefreshedTracks tracks. */
        public tracks: Server2Client.IRefreshedTrackInfo[];

        /** RS2C_SyncRefreshedTracks RefreshTs. */
        public RefreshTs: number;

        /** RS2C_SyncRefreshedTracks RefreshCnt. */
        public RefreshCnt: number;

        /**
         * Decodes a RS2C_SyncRefreshedTracks message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_SyncRefreshedTracks
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_SyncRefreshedTracks;
    }

    namespace RS2C_SyncRefreshedTracks {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32007
        }
    }

    /** Properties of a RS2C_AnimalSync. */
    interface IRS2C_AnimalSync {

        /** RS2C_AnimalSync code */
        code?: (common.AckCode|null);

        /** RS2C_AnimalSync animals */
        animals?: (common.IAnimal[]|null);
    }

    /** Represents a RS2C_AnimalSync. */
    class RS2C_AnimalSync implements IRS2C_AnimalSync {

        /**
         * Constructs a new RS2C_AnimalSync.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_AnimalSync);

        /** RS2C_AnimalSync code. */
        public code: common.AckCode;

        /** RS2C_AnimalSync animals. */
        public animals: common.IAnimal[];

        /**
         * Decodes a RS2C_AnimalSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_AnimalSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_AnimalSync;
    }

    namespace RS2C_AnimalSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32008
        }
    }

    /** Properties of a LiteGroundInfo. */
    interface ILiteGroundInfo {

        /** LiteGroundInfo playerInfo */
        playerInfo?: (common.IPlayerInfo|null);

        /** LiteGroundInfo awards */
        awards?: (number[]|null);
    }

    /** Represents a LiteGroundInfo. */
    class LiteGroundInfo implements ILiteGroundInfo {

        /**
         * Constructs a new LiteGroundInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILiteGroundInfo);

        /** LiteGroundInfo playerInfo. */
        public playerInfo?: (common.IPlayerInfo|null);

        /** LiteGroundInfo awards. */
        public awards: number[];

        /**
         * Decodes a LiteGroundInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LiteGroundInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LiteGroundInfo;
    }

    /** Properties of a RS2C_VisitListACK. */
    interface IRS2C_VisitListACK {

        /** RS2C_VisitListACK code */
        code?: (common.AckCode|null);

        /** RS2C_VisitListACK refreshTs */
        refreshTs?: (number|null);

        /** RS2C_VisitListACK grounds */
        grounds?: (Server2Client.ILiteGroundInfo[]|null);
    }

    /** Represents a RS2C_VisitListACK. */
    class RS2C_VisitListACK implements IRS2C_VisitListACK {

        /**
         * Constructs a new RS2C_VisitListACK.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_VisitListACK);

        /** RS2C_VisitListACK code. */
        public code: common.AckCode;

        /** RS2C_VisitListACK refreshTs. */
        public refreshTs: number;

        /** RS2C_VisitListACK grounds. */
        public grounds: Server2Client.ILiteGroundInfo[];

        /**
         * Decodes a RS2C_VisitListACK message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_VisitListACK
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_VisitListACK;
    }

    namespace RS2C_VisitListACK {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32009
        }
    }

    /** Properties of a RS2C_NotifySettleAward. */
    interface IRS2C_NotifySettleAward {

        /** RS2C_NotifySettleAward code */
        code?: (common.AckCode|null);

        /** RS2C_NotifySettleAward uid */
        uid?: (string|null);

        /** RS2C_NotifySettleAward playerInfo */
        playerInfo?: (common.IPlayerInfo|null);

        /** RS2C_NotifySettleAward awardID */
        awardID?: (number|null);

        /** RS2C_NotifySettleAward awardCnt */
        awardCnt?: (number|null);
    }

    /** Represents a RS2C_NotifySettleAward. */
    class RS2C_NotifySettleAward implements IRS2C_NotifySettleAward {

        /**
         * Constructs a new RS2C_NotifySettleAward.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_NotifySettleAward);

        /** RS2C_NotifySettleAward code. */
        public code: common.AckCode;

        /** RS2C_NotifySettleAward uid. */
        public uid: string;

        /** RS2C_NotifySettleAward playerInfo. */
        public playerInfo?: (common.IPlayerInfo|null);

        /** RS2C_NotifySettleAward awardID. */
        public awardID: number;

        /** RS2C_NotifySettleAward awardCnt. */
        public awardCnt: number;

        /**
         * Decodes a RS2C_NotifySettleAward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_NotifySettleAward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_NotifySettleAward;
    }

    namespace RS2C_NotifySettleAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32010
        }
    }

    /** Properties of a RS2C_ItemSync. */
    interface IRS2C_ItemSync {

        /** RS2C_ItemSync code */
        code?: (common.AckCode|null);

        /** RS2C_ItemSync items */
        items?: (common.IRallyItem[]|null);

        /** RS2C_ItemSync reason */
        reason?: (string|null);
    }

    /** Represents a RS2C_ItemSync. */
    class RS2C_ItemSync implements IRS2C_ItemSync {

        /**
         * Constructs a new RS2C_ItemSync.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_ItemSync);

        /** RS2C_ItemSync code. */
        public code: common.AckCode;

        /** RS2C_ItemSync items. */
        public items: common.IRallyItem[];

        /** RS2C_ItemSync reason. */
        public reason: string;

        /**
         * Decodes a RS2C_ItemSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_ItemSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_ItemSync;
    }

    namespace RS2C_ItemSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32011
        }
    }

    /** Properties of a RS2C_TransportInfo. */
    interface IRS2C_TransportInfo {

        /** RS2C_TransportInfo code */
        code?: (common.AckCode|null);

        /** RS2C_TransportInfo trackStates */
        trackStates?: (common.ITrackState[]|null);
    }

    /** Represents a RS2C_TransportInfo. */
    class RS2C_TransportInfo implements IRS2C_TransportInfo {

        /**
         * Constructs a new RS2C_TransportInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_TransportInfo);

        /** RS2C_TransportInfo code. */
        public code: common.AckCode;

        /** RS2C_TransportInfo trackStates. */
        public trackStates: common.ITrackState[];

        /**
         * Decodes a RS2C_TransportInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_TransportInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_TransportInfo;
    }

    namespace RS2C_TransportInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32012
        }
    }

    /** Properties of an EnemyInfo. */
    interface IEnemyInfo {

        /** EnemyInfo ground */
        ground?: (Server2Client.ILiteGroundInfo|null);
    }

    /** Represents an EnemyInfo. */
    class EnemyInfo implements IEnemyInfo {

        /**
         * Constructs a new EnemyInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IEnemyInfo);

        /** EnemyInfo ground. */
        public ground?: (Server2Client.ILiteGroundInfo|null);

        /**
         * Decodes an EnemyInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns EnemyInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.EnemyInfo;
    }

    /** Properties of a RS2C_EnemyList. */
    interface IRS2C_EnemyList {

        /** RS2C_EnemyList code */
        code?: (common.AckCode|null);

        /** RS2C_EnemyList page */
        page?: (number|null);

        /** RS2C_EnemyList enemies */
        enemies?: (Server2Client.IEnemyInfo[]|null);
    }

    /** Represents a RS2C_EnemyList. */
    class RS2C_EnemyList implements IRS2C_EnemyList {

        /**
         * Constructs a new RS2C_EnemyList.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_EnemyList);

        /** RS2C_EnemyList code. */
        public code: common.AckCode;

        /** RS2C_EnemyList page. */
        public page: number;

        /** RS2C_EnemyList enemies. */
        public enemies: Server2Client.IEnemyInfo[];

        /**
         * Decodes a RS2C_EnemyList message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_EnemyList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_EnemyList;
    }

    namespace RS2C_EnemyList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32013
        }
    }

    /** CheerStatus enum. */
    enum CheerStatus {
        Unknown = 0,
        CanCheer = 1,
        AlreadyCheered = 2,
        Full = 3,
        NoCnt = 4,
        NoCarry = 5,
        FinishCarry = 6
    }

    /** Properties of a RS2C_CheerACK. */
    interface IRS2C_CheerACK {

        /** RS2C_CheerACK code */
        code?: (Server2Client.RS2C_CheerACK.AckCode|null);

        /** RS2C_CheerACK isPlanetCheer */
        isPlanetCheer?: (boolean|null);

        /** RS2C_CheerACK cheerCnt */
        cheerCnt?: (number|null);

        /** RS2C_CheerACK planetCheerCnt */
        planetCheerCnt?: (number|null);
    }

    /** Represents a RS2C_CheerACK. */
    class RS2C_CheerACK implements IRS2C_CheerACK {

        /**
         * Constructs a new RS2C_CheerACK.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_CheerACK);

        /** RS2C_CheerACK code. */
        public code: Server2Client.RS2C_CheerACK.AckCode;

        /** RS2C_CheerACK isPlanetCheer. */
        public isPlanetCheer: boolean;

        /** RS2C_CheerACK cheerCnt. */
        public cheerCnt: number;

        /** RS2C_CheerACK planetCheerCnt. */
        public planetCheerCnt: number;

        /**
         * Decodes a RS2C_CheerACK message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_CheerACK
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_CheerACK;
    }

    namespace RS2C_CheerACK {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32014
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ParamsErr = 2,
            AlreadyCheered = 3,
            Full = 4,
            NoCnt = 5,
            NoCarry = 6,
            FinishCarry = 7,
            CanNotCheerSelf = 8
        }
    }

    /** Properties of a RS2C_LogList. */
    interface IRS2C_LogList {

        /** RS2C_LogList code */
        code?: (common.AckCode|null);

        /** RS2C_LogList page */
        page?: (number|null);

        /** RS2C_LogList logs */
        logs?: (common.ILog[]|null);
    }

    /** Represents a RS2C_LogList. */
    class RS2C_LogList implements IRS2C_LogList {

        /**
         * Constructs a new RS2C_LogList.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_LogList);

        /** RS2C_LogList code. */
        public code: common.AckCode;

        /** RS2C_LogList page. */
        public page: number;

        /** RS2C_LogList logs. */
        public logs: common.ILog[];

        /**
         * Decodes a RS2C_LogList message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_LogList
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_LogList;
    }

    namespace RS2C_LogList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32015
        }
    }

    /** Properties of a RS2C_RedPointSync. */
    interface IRS2C_RedPointSync {

        /** RS2C_RedPointSync hasReward */
        hasReward?: (boolean|null);

        /** RS2C_RedPointSync hasLog */
        hasLog?: (boolean|null);
    }

    /** Represents a RS2C_RedPointSync. */
    class RS2C_RedPointSync implements IRS2C_RedPointSync {

        /**
         * Constructs a new RS2C_RedPointSync.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_RedPointSync);

        /** RS2C_RedPointSync hasReward. */
        public hasReward: boolean;

        /** RS2C_RedPointSync hasLog. */
        public hasLog: boolean;

        /**
         * Decodes a RS2C_RedPointSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_RedPointSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_RedPointSync;
    }

    namespace RS2C_RedPointSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32016
        }
    }

    /** Properties of a RS2C_GuideFinishAck. */
    interface IRS2C_GuideFinishAck {

        /** RS2C_GuideFinishAck code */
        code?: (Server2Client.RS2C_GuideFinishAck.AckCode|null);
    }

    /** Represents a RS2C_GuideFinishAck. */
    class RS2C_GuideFinishAck implements IRS2C_GuideFinishAck {

        /**
         * Constructs a new RS2C_GuideFinishAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GuideFinishAck);

        /** RS2C_GuideFinishAck code. */
        public code: Server2Client.RS2C_GuideFinishAck.AckCode;

        /**
         * Decodes a RS2C_GuideFinishAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GuideFinishAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GuideFinishAck;
    }

    namespace RS2C_GuideFinishAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32017
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_GetMyCheerInfoAck. */
    interface IRS2C_GetMyCheerInfoAck {

        /** RS2C_GetMyCheerInfoAck code */
        code?: (Server2Client.RS2C_GetMyCheerInfoAck.AckCode|null);

        /** RS2C_GetMyCheerInfoAck cheerCnt */
        cheerCnt?: (number|null);

        /** RS2C_GetMyCheerInfoAck cheerMax */
        cheerMax?: (number|null);

        /** RS2C_GetMyCheerInfoAck planetCheerCnt */
        planetCheerCnt?: (number|null);

        /** RS2C_GetMyCheerInfoAck planetCheerMax */
        planetCheerMax?: (number|null);

        /** RS2C_GetMyCheerInfoAck cheerRefreshTime */
        cheerRefreshTime?: (number|null);
    }

    /** Represents a RS2C_GetMyCheerInfoAck. */
    class RS2C_GetMyCheerInfoAck implements IRS2C_GetMyCheerInfoAck {

        /**
         * Constructs a new RS2C_GetMyCheerInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetMyCheerInfoAck);

        /** RS2C_GetMyCheerInfoAck code. */
        public code: Server2Client.RS2C_GetMyCheerInfoAck.AckCode;

        /** RS2C_GetMyCheerInfoAck cheerCnt. */
        public cheerCnt: number;

        /** RS2C_GetMyCheerInfoAck cheerMax. */
        public cheerMax: number;

        /** RS2C_GetMyCheerInfoAck planetCheerCnt. */
        public planetCheerCnt: number;

        /** RS2C_GetMyCheerInfoAck planetCheerMax. */
        public planetCheerMax: number;

        /** RS2C_GetMyCheerInfoAck cheerRefreshTime. */
        public cheerRefreshTime: number;

        /**
         * Decodes a RS2C_GetMyCheerInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetMyCheerInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetMyCheerInfoAck;
    }

    namespace RS2C_GetMyCheerInfoAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32018
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_ReceiveAwardAck. */
    interface IRS2C_ReceiveAwardAck {

        /** RS2C_ReceiveAwardAck code */
        code?: (Server2Client.RS2C_ReceiveAwardAck.AckCode|null);
    }

    /** Represents a RS2C_ReceiveAwardAck. */
    class RS2C_ReceiveAwardAck implements IRS2C_ReceiveAwardAck {

        /**
         * Constructs a new RS2C_ReceiveAwardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_ReceiveAwardAck);

        /** RS2C_ReceiveAwardAck code. */
        public code: Server2Client.RS2C_ReceiveAwardAck.AckCode;

        /**
         * Decodes a RS2C_ReceiveAwardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_ReceiveAwardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_ReceiveAwardAck;
    }

    namespace RS2C_ReceiveAwardAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32019
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_GetRallyConfigAck. */
    interface IRS2C_GetRallyConfigAck {

        /** RS2C_GetRallyConfigAck code */
        code?: (Server2Client.RS2C_GetRallyConfigAck.AckCode|null);

        /** RS2C_GetRallyConfigAck configs */
        configs?: ({ [k: string]: string }|null);
    }

    /** Represents a RS2C_GetRallyConfigAck. */
    class RS2C_GetRallyConfigAck implements IRS2C_GetRallyConfigAck {

        /**
         * Constructs a new RS2C_GetRallyConfigAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetRallyConfigAck);

        /** RS2C_GetRallyConfigAck code. */
        public code: Server2Client.RS2C_GetRallyConfigAck.AckCode;

        /** RS2C_GetRallyConfigAck configs. */
        public configs: { [k: string]: string };

        /**
         * Decodes a RS2C_GetRallyConfigAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetRallyConfigAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetRallyConfigAck;
    }

    namespace RS2C_GetRallyConfigAck {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32020
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_GetFarmRoomInfo_Ack. */
    interface IRS2C_GetFarmRoomInfo_Ack {

        /** RS2C_GetFarmRoomInfo_Ack code */
        code?: (Server2Client.RS2C_GetFarmRoomInfo_Ack.AckCode|null);

        /** RS2C_GetFarmRoomInfo_Ack gotScoreReward */
        gotScoreReward?: (number[]|null);

        /** RS2C_GetFarmRoomInfo_Ack levelSettleInfo */
        levelSettleInfo?: (Server2Client.RS2C_GetFarmRoomInfo_Ack.ILevelSettleInfo|null);

        /** RS2C_GetFarmRoomInfo_Ack isGotRankReward */
        isGotRankReward?: (boolean|null);

        /** RS2C_GetFarmRoomInfo_Ack teams */
        teams?: (Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamInfo[]|null);

        /** RS2C_GetFarmRoomInfo_Ack roomId */
        roomId?: (string|null);
    }

    /** Represents a RS2C_GetFarmRoomInfo_Ack. */
    class RS2C_GetFarmRoomInfo_Ack implements IRS2C_GetFarmRoomInfo_Ack {

        /**
         * Constructs a new RS2C_GetFarmRoomInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetFarmRoomInfo_Ack);

        /** RS2C_GetFarmRoomInfo_Ack code. */
        public code: Server2Client.RS2C_GetFarmRoomInfo_Ack.AckCode;

        /** RS2C_GetFarmRoomInfo_Ack gotScoreReward. */
        public gotScoreReward: number[];

        /** RS2C_GetFarmRoomInfo_Ack levelSettleInfo. */
        public levelSettleInfo?: (Server2Client.RS2C_GetFarmRoomInfo_Ack.ILevelSettleInfo|null);

        /** RS2C_GetFarmRoomInfo_Ack isGotRankReward. */
        public isGotRankReward: boolean;

        /** RS2C_GetFarmRoomInfo_Ack teams. */
        public teams: Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamInfo[];

        /** RS2C_GetFarmRoomInfo_Ack roomId. */
        public roomId: string;

        /**
         * Decodes a RS2C_GetFarmRoomInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetFarmRoomInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRoomInfo_Ack;
    }

    namespace RS2C_GetFarmRoomInfo_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32021
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoRoom = 2,
            NoPlanet = 3
        }

        /** Properties of a TeamInfo. */
        interface ITeamInfo {

            /** TeamInfo users */
            users?: (Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamUserInfo[]|null);

            /** TeamInfo teamId */
            teamId?: (number|null);

            /** TeamInfo updateTime */
            updateTime?: (number|null);

            /** TeamInfo planetId */
            planetId?: (string|null);

            /** TeamInfo planetName */
            planetName?: (string|null);

            /** TeamInfo level */
            level?: (number|null);

            /** TeamInfo rank */
            rank?: (number|null);
        }

        /** Represents a TeamInfo. */
        class TeamInfo implements ITeamInfo {

            /**
             * Constructs a new TeamInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamInfo);

            /** TeamInfo users. */
            public users: Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamUserInfo[];

            /** TeamInfo teamId. */
            public teamId: number;

            /** TeamInfo updateTime. */
            public updateTime: number;

            /** TeamInfo planetId. */
            public planetId: string;

            /** TeamInfo planetName. */
            public planetName: string;

            /** TeamInfo level. */
            public level: number;

            /** TeamInfo rank. */
            public rank: number;

            /**
             * Decodes a TeamInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRoomInfo_Ack.TeamInfo;
        }

        /** Properties of a TeamUserInfo. */
        interface ITeamUserInfo {

            /** TeamUserInfo fid */
            fid?: (string|null);

            /** TeamUserInfo nickname */
            nickname?: (string|null);

            /** TeamUserInfo avatar */
            avatar?: (string|null);

            /** TeamUserInfo adCode */
            adCode?: (string|null);

            /** TeamUserInfo skin */
            skin?: (number|null);

            /** TeamUserInfo score */
            score?: (number|null);

            /** TeamUserInfo awards */
            awards?: (number[]|null);
        }

        /** Represents a TeamUserInfo. */
        class TeamUserInfo implements ITeamUserInfo {

            /**
             * Constructs a new TeamUserInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmRoomInfo_Ack.ITeamUserInfo);

            /** TeamUserInfo fid. */
            public fid: string;

            /** TeamUserInfo nickname. */
            public nickname: string;

            /** TeamUserInfo avatar. */
            public avatar: string;

            /** TeamUserInfo adCode. */
            public adCode: string;

            /** TeamUserInfo skin. */
            public skin: number;

            /** TeamUserInfo score. */
            public score: number;

            /** TeamUserInfo awards. */
            public awards: number[];

            /**
             * Decodes a TeamUserInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamUserInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRoomInfo_Ack.TeamUserInfo;
        }

        /** Properties of a LevelSettleInfo. */
        interface ILevelSettleInfo {

            /** LevelSettleInfo oldLevel */
            oldLevel?: (number|null);

            /** LevelSettleInfo currLevel */
            currLevel?: (number|null);

            /** LevelSettleInfo isLevelSettled */
            isLevelSettled?: (boolean|null);
        }

        /** Represents a LevelSettleInfo. */
        class LevelSettleInfo implements ILevelSettleInfo {

            /**
             * Constructs a new LevelSettleInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmRoomInfo_Ack.ILevelSettleInfo);

            /** LevelSettleInfo oldLevel. */
            public oldLevel: number;

            /** LevelSettleInfo currLevel. */
            public currLevel: number;

            /** LevelSettleInfo isLevelSettled. */
            public isLevelSettled: boolean;

            /**
             * Decodes a LevelSettleInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns LevelSettleInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRoomInfo_Ack.LevelSettleInfo;
        }
    }

    /** Properties of a RS2C_GetFarmMemberContributeList_Ack. */
    interface IRS2C_GetFarmMemberContributeList_Ack {

        /** RS2C_GetFarmMemberContributeList_Ack code */
        code?: (Server2Client.RS2C_GetFarmMemberContributeList_Ack.AckCode|null);

        /** RS2C_GetFarmMemberContributeList_Ack members */
        members?: (Server2Client.RS2C_GetFarmMemberContributeList_Ack.IMemberContribute[]|null);

        /** RS2C_GetFarmMemberContributeList_Ack teams */
        teams?: (Server2Client.RS2C_GetFarmMemberContributeList_Ack.ITeamContribute[]|null);
    }

    /** Represents a RS2C_GetFarmMemberContributeList_Ack. */
    class RS2C_GetFarmMemberContributeList_Ack implements IRS2C_GetFarmMemberContributeList_Ack {

        /**
         * Constructs a new RS2C_GetFarmMemberContributeList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetFarmMemberContributeList_Ack);

        /** RS2C_GetFarmMemberContributeList_Ack code. */
        public code: Server2Client.RS2C_GetFarmMemberContributeList_Ack.AckCode;

        /** RS2C_GetFarmMemberContributeList_Ack members. */
        public members: Server2Client.RS2C_GetFarmMemberContributeList_Ack.IMemberContribute[];

        /** RS2C_GetFarmMemberContributeList_Ack teams. */
        public teams: Server2Client.RS2C_GetFarmMemberContributeList_Ack.ITeamContribute[];

        /**
         * Decodes a RS2C_GetFarmMemberContributeList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetFarmMemberContributeList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmMemberContributeList_Ack;
    }

    namespace RS2C_GetFarmMemberContributeList_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32022
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoRoom = 2,
            NoPlanet = 3
        }

        /** Properties of a MemberContribute. */
        interface IMemberContribute {

            /** MemberContribute fid */
            fid?: (string|null);

            /** MemberContribute nickname */
            nickname?: (string|null);

            /** MemberContribute avatar */
            avatar?: (string|null);

            /** MemberContribute adCode */
            adCode?: (string|null);

            /** MemberContribute skin */
            skin?: (number|null);

            /** MemberContribute score */
            score?: (number|null);
        }

        /** Represents a MemberContribute. */
        class MemberContribute implements IMemberContribute {

            /**
             * Constructs a new MemberContribute.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmMemberContributeList_Ack.IMemberContribute);

            /** MemberContribute fid. */
            public fid: string;

            /** MemberContribute nickname. */
            public nickname: string;

            /** MemberContribute avatar. */
            public avatar: string;

            /** MemberContribute adCode. */
            public adCode: string;

            /** MemberContribute skin. */
            public skin: number;

            /** MemberContribute score. */
            public score: number;

            /**
             * Decodes a MemberContribute message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MemberContribute
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmMemberContributeList_Ack.MemberContribute;
        }

        /** Properties of a TeamContribute. */
        interface ITeamContribute {

            /** TeamContribute teamId */
            teamId?: (number|null);

            /** TeamContribute planetId */
            planetId?: (string|null);

            /** TeamContribute planetName */
            planetName?: (string|null);

            /** TeamContribute score */
            score?: (number|null);
        }

        /** Represents a TeamContribute. */
        class TeamContribute implements ITeamContribute {

            /**
             * Constructs a new TeamContribute.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmMemberContributeList_Ack.ITeamContribute);

            /** TeamContribute teamId. */
            public teamId: number;

            /** TeamContribute planetId. */
            public planetId: string;

            /** TeamContribute planetName. */
            public planetName: string;

            /** TeamContribute score. */
            public score: number;

            /**
             * Decodes a TeamContribute message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamContribute
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmMemberContributeList_Ack.TeamContribute;
        }
    }

    /** Properties of a RS2C_GetFarmRankInfo_Ack. */
    interface IRS2C_GetFarmRankInfo_Ack {

        /** RS2C_GetFarmRankInfo_Ack code */
        code?: (Server2Client.RS2C_GetFarmRankInfo_Ack.AckCode|null);

        /** RS2C_GetFarmRankInfo_Ack teams */
        teams?: (Server2Client.RS2C_GetFarmRankInfo_Ack.ITeamInfo[]|null);
    }

    /** Represents a RS2C_GetFarmRankInfo_Ack. */
    class RS2C_GetFarmRankInfo_Ack implements IRS2C_GetFarmRankInfo_Ack {

        /**
         * Constructs a new RS2C_GetFarmRankInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetFarmRankInfo_Ack);

        /** RS2C_GetFarmRankInfo_Ack code. */
        public code: Server2Client.RS2C_GetFarmRankInfo_Ack.AckCode;

        /** RS2C_GetFarmRankInfo_Ack teams. */
        public teams: Server2Client.RS2C_GetFarmRankInfo_Ack.ITeamInfo[];

        /**
         * Decodes a RS2C_GetFarmRankInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetFarmRankInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRankInfo_Ack;
    }

    namespace RS2C_GetFarmRankInfo_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32023
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a TeamInfo. */
        interface ITeamInfo {

            /** TeamInfo planetId */
            planetId?: (string|null);

            /** TeamInfo planetName */
            planetName?: (string|null);

            /** TeamInfo score */
            score?: (number|null);
        }

        /** Represents a TeamInfo. */
        class TeamInfo implements ITeamInfo {

            /**
             * Constructs a new TeamInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetFarmRankInfo_Ack.ITeamInfo);

            /** TeamInfo planetId. */
            public planetId: string;

            /** TeamInfo planetName. */
            public planetName: string;

            /** TeamInfo score. */
            public score: number;

            /**
             * Decodes a TeamInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetFarmRankInfo_Ack.TeamInfo;
        }
    }

    /** Properties of a RS2C_FarmScoreRewards_Ack. */
    interface IRS2C_FarmScoreRewards_Ack {

        /** RS2C_FarmScoreRewards_Ack code */
        code?: (Server2Client.RS2C_FarmScoreRewards_Ack.AckCode|null);

        /** RS2C_FarmScoreRewards_Ack rewards */
        rewards?: (Server2Client.RS2C_FarmScoreRewards_Ack.IRewardInfo[]|null);

        /** RS2C_FarmScoreRewards_Ack gotScoreReward */
        gotScoreReward?: (number[]|null);
    }

    /** Represents a RS2C_FarmScoreRewards_Ack. */
    class RS2C_FarmScoreRewards_Ack implements IRS2C_FarmScoreRewards_Ack {

        /**
         * Constructs a new RS2C_FarmScoreRewards_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_FarmScoreRewards_Ack);

        /** RS2C_FarmScoreRewards_Ack code. */
        public code: Server2Client.RS2C_FarmScoreRewards_Ack.AckCode;

        /** RS2C_FarmScoreRewards_Ack rewards. */
        public rewards: Server2Client.RS2C_FarmScoreRewards_Ack.IRewardInfo[];

        /** RS2C_FarmScoreRewards_Ack gotScoreReward. */
        public gotScoreReward: number[];

        /**
         * Decodes a RS2C_FarmScoreRewards_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_FarmScoreRewards_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_FarmScoreRewards_Ack;
    }

    namespace RS2C_FarmScoreRewards_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32024
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a RewardInfo. */
        interface IRewardInfo {

            /** RewardInfo id */
            id?: (number|null);

            /** RewardInfo score */
            score?: (number|null);

            /** RewardInfo item */
            item?: (Server2Client.IItemInfo[]|null);
        }

        /** Represents a RewardInfo. */
        class RewardInfo implements IRewardInfo {

            /**
             * Constructs a new RewardInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_FarmScoreRewards_Ack.IRewardInfo);

            /** RewardInfo id. */
            public id: number;

            /** RewardInfo score. */
            public score: number;

            /** RewardInfo item. */
            public item: Server2Client.IItemInfo[];

            /**
             * Decodes a RewardInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns RewardInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_FarmScoreRewards_Ack.RewardInfo;
        }
    }

    /** Properties of a RS2C_ClaimFarmScoreReward_Ack. */
    interface IRS2C_ClaimFarmScoreReward_Ack {

        /** RS2C_ClaimFarmScoreReward_Ack code */
        code?: (Server2Client.RS2C_ClaimFarmScoreReward_Ack.AckCode|null);

        /** RS2C_ClaimFarmScoreReward_Ack rewardId */
        rewardId?: (number|null);

        /** RS2C_ClaimFarmScoreReward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);

        /** RS2C_ClaimFarmScoreReward_Ack gotScoreReward */
        gotScoreReward?: (number[]|null);
    }

    /** Represents a RS2C_ClaimFarmScoreReward_Ack. */
    class RS2C_ClaimFarmScoreReward_Ack implements IRS2C_ClaimFarmScoreReward_Ack {

        /**
         * Constructs a new RS2C_ClaimFarmScoreReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_ClaimFarmScoreReward_Ack);

        /** RS2C_ClaimFarmScoreReward_Ack code. */
        public code: Server2Client.RS2C_ClaimFarmScoreReward_Ack.AckCode;

        /** RS2C_ClaimFarmScoreReward_Ack rewardId. */
        public rewardId: number;

        /** RS2C_ClaimFarmScoreReward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /** RS2C_ClaimFarmScoreReward_Ack gotScoreReward. */
        public gotScoreReward: number[];

        /**
         * Decodes a RS2C_ClaimFarmScoreReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_ClaimFarmScoreReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_ClaimFarmScoreReward_Ack;
    }

    namespace RS2C_ClaimFarmScoreReward_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32025
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyGot = 2,
            NotReach = 3
        }
    }

    /** Properties of a RS2C_UseMushroom_Ack. */
    interface IRS2C_UseMushroom_Ack {

        /** RS2C_UseMushroom_Ack code */
        code?: (Server2Client.RS2C_UseMushroom_Ack.AckCode|null);

        /** RS2C_UseMushroom_Ack cnt */
        cnt?: (number|null);
    }

    /** Represents a RS2C_UseMushroom_Ack. */
    class RS2C_UseMushroom_Ack implements IRS2C_UseMushroom_Ack {

        /**
         * Constructs a new RS2C_UseMushroom_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_UseMushroom_Ack);

        /** RS2C_UseMushroom_Ack code. */
        public code: Server2Client.RS2C_UseMushroom_Ack.AckCode;

        /** RS2C_UseMushroom_Ack cnt. */
        public cnt: number;

        /**
         * Decodes a RS2C_UseMushroom_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_UseMushroom_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_UseMushroom_Ack;
    }

    namespace RS2C_UseMushroom_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32026
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_GetMushroom_Ack. */
    interface IRS2C_GetMushroom_Ack {

        /** RS2C_GetMushroom_Ack code */
        code?: (Server2Client.RS2C_GetMushroom_Ack.AckCode|null);

        /** RS2C_GetMushroom_Ack count */
        count?: (number|null);
    }

    /** Represents a RS2C_GetMushroom_Ack. */
    class RS2C_GetMushroom_Ack implements IRS2C_GetMushroom_Ack {

        /**
         * Constructs a new RS2C_GetMushroom_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetMushroom_Ack);

        /** RS2C_GetMushroom_Ack code. */
        public code: Server2Client.RS2C_GetMushroom_Ack.AckCode;

        /** RS2C_GetMushroom_Ack count. */
        public count: number;

        /**
         * Decodes a RS2C_GetMushroom_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetMushroom_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetMushroom_Ack;
    }

    namespace RS2C_GetMushroom_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32027
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RS2C_GetCampMushroomRank_Ack. */
    interface IRS2C_GetCampMushroomRank_Ack {

        /** RS2C_GetCampMushroomRank_Ack code */
        code?: (Server2Client.RS2C_GetCampMushroomRank_Ack.AckCode|null);

        /** RS2C_GetCampMushroomRank_Ack ranks */
        ranks?: (Server2Client.RS2C_GetCampMushroomRank_Ack.ICampMushroomRank[]|null);
    }

    /** Represents a RS2C_GetCampMushroomRank_Ack. */
    class RS2C_GetCampMushroomRank_Ack implements IRS2C_GetCampMushroomRank_Ack {

        /**
         * Constructs a new RS2C_GetCampMushroomRank_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRS2C_GetCampMushroomRank_Ack);

        /** RS2C_GetCampMushroomRank_Ack code. */
        public code: Server2Client.RS2C_GetCampMushroomRank_Ack.AckCode;

        /** RS2C_GetCampMushroomRank_Ack ranks. */
        public ranks: Server2Client.RS2C_GetCampMushroomRank_Ack.ICampMushroomRank[];

        /**
         * Decodes a RS2C_GetCampMushroomRank_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RS2C_GetCampMushroomRank_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetCampMushroomRank_Ack;
    }

    namespace RS2C_GetCampMushroomRank_Ack {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 32028
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a CampMushroomRank. */
        interface ICampMushroomRank {

            /** CampMushroomRank fid */
            fid?: (string|null);

            /** CampMushroomRank nickname */
            nickname?: (string|null);

            /** CampMushroomRank avatar */
            avatar?: (string|null);

            /** CampMushroomRank cnt */
            cnt?: (number|null);
        }

        /** Represents a CampMushroomRank. */
        class CampMushroomRank implements ICampMushroomRank {

            /**
             * Constructs a new CampMushroomRank.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.RS2C_GetCampMushroomRank_Ack.ICampMushroomRank);

            /** CampMushroomRank fid. */
            public fid: string;

            /** CampMushroomRank nickname. */
            public nickname: string;

            /** CampMushroomRank avatar. */
            public avatar: string;

            /** CampMushroomRank cnt. */
            public cnt: number;

            /**
             * Decodes a CampMushroomRank message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns CampMushroomRank
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RS2C_GetCampMushroomRank_Ack.CampMushroomRank;
        }
    }

    /** Properties of a PS2C_DailyMatch_Start. */
    interface IPS2C_DailyMatch_Start {

        /** PS2C_DailyMatch_Start ackCode */
        ackCode?: (Server2Client.PS2C_DailyMatch_Start.AckCode|null);

        /** PS2C_DailyMatch_Start matchData */
        matchData?: (string|null);

        /** PS2C_DailyMatch_Start matchToken */
        matchToken?: (string|null);

        /** PS2C_DailyMatch_Start encrypt */
        encrypt?: (boolean|null);
    }

    /** Represents a PS2C_DailyMatch_Start. */
    class PS2C_DailyMatch_Start implements IPS2C_DailyMatch_Start {

        /**
         * Constructs a new PS2C_DailyMatch_Start.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DailyMatch_Start);

        /** PS2C_DailyMatch_Start ackCode. */
        public ackCode: Server2Client.PS2C_DailyMatch_Start.AckCode;

        /** PS2C_DailyMatch_Start matchData. */
        public matchData: string;

        /** PS2C_DailyMatch_Start matchToken. */
        public matchToken: string;

        /** PS2C_DailyMatch_Start encrypt. */
        public encrypt: boolean;

        /**
         * Decodes a PS2C_DailyMatch_Start message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DailyMatch_Start
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DailyMatch_Start;
    }

    namespace PS2C_DailyMatch_Start {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 35101
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnoughCoin = 2,
            TimeLimit = 3,
            ContinueLastMatch = 4
        }
    }

    /** Properties of a PS2C_DailyMatch_MoveStep. */
    interface IPS2C_DailyMatch_MoveStep {

        /** PS2C_DailyMatch_MoveStep ackCode */
        ackCode?: (Server2Client.PS2C_DailyMatch_MoveStep.AckCode|null);

        /** PS2C_DailyMatch_MoveStep stepData */
        stepData?: (string|null);
    }

    /** Represents a PS2C_DailyMatch_MoveStep. */
    class PS2C_DailyMatch_MoveStep implements IPS2C_DailyMatch_MoveStep {

        /**
         * Constructs a new PS2C_DailyMatch_MoveStep.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DailyMatch_MoveStep);

        /** PS2C_DailyMatch_MoveStep ackCode. */
        public ackCode: Server2Client.PS2C_DailyMatch_MoveStep.AckCode;

        /** PS2C_DailyMatch_MoveStep stepData. */
        public stepData: string;

        /**
         * Decodes a PS2C_DailyMatch_MoveStep message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DailyMatch_MoveStep
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DailyMatch_MoveStep;
    }

    namespace PS2C_DailyMatch_MoveStep {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 35102
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NeedFullSync = 2,
            InvalidToken = 3,
            InvalidMessage = 4
        }
    }

    /** Properties of a PS2C_DailyMatch_GiveUp. */
    interface IPS2C_DailyMatch_GiveUp {
    }

    /** Represents a PS2C_DailyMatch_GiveUp. */
    class PS2C_DailyMatch_GiveUp implements IPS2C_DailyMatch_GiveUp {

        /**
         * Constructs a new PS2C_DailyMatch_GiveUp.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DailyMatch_GiveUp);

        /**
         * Decodes a PS2C_DailyMatch_GiveUp message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DailyMatch_GiveUp
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DailyMatch_GiveUp;
    }

    /** Properties of a PS2C_DailyMatch_FullStateSync. */
    interface IPS2C_DailyMatch_FullStateSync {

        /** PS2C_DailyMatch_FullStateSync ackCode */
        ackCode?: (Server2Client.PS2C_DailyMatch_FullStateSync.AckCode|null);

        /** PS2C_DailyMatch_FullStateSync matchData */
        matchData?: (string|null);
    }

    /** Represents a PS2C_DailyMatch_FullStateSync. */
    class PS2C_DailyMatch_FullStateSync implements IPS2C_DailyMatch_FullStateSync {

        /**
         * Constructs a new PS2C_DailyMatch_FullStateSync.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DailyMatch_FullStateSync);

        /** PS2C_DailyMatch_FullStateSync ackCode. */
        public ackCode: Server2Client.PS2C_DailyMatch_FullStateSync.AckCode;

        /** PS2C_DailyMatch_FullStateSync matchData. */
        public matchData: string;

        /**
         * Decodes a PS2C_DailyMatch_FullStateSync message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DailyMatch_FullStateSync
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DailyMatch_FullStateSync;
    }

    namespace PS2C_DailyMatch_FullStateSync {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            InvalidToken = 3
        }
    }

    /** Properties of a PS2C_DailyMatch_UseItem. */
    interface IPS2C_DailyMatch_UseItem {

        /** PS2C_DailyMatch_UseItem ackCode */
        ackCode?: (Server2Client.PS2C_DailyMatch_UseItem.AckCode|null);

        /** PS2C_DailyMatch_UseItem matchData */
        matchData?: (string|null);
    }

    /** Represents a PS2C_DailyMatch_UseItem. */
    class PS2C_DailyMatch_UseItem implements IPS2C_DailyMatch_UseItem {

        /**
         * Constructs a new PS2C_DailyMatch_UseItem.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DailyMatch_UseItem);

        /** PS2C_DailyMatch_UseItem ackCode. */
        public ackCode: Server2Client.PS2C_DailyMatch_UseItem.AckCode;

        /** PS2C_DailyMatch_UseItem matchData. */
        public matchData: string;

        /**
         * Decodes a PS2C_DailyMatch_UseItem message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DailyMatch_UseItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DailyMatch_UseItem;
    }

    namespace PS2C_DailyMatch_UseItem {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            InvalidToken = 3
        }
    }

    /** Properties of a PS2C_EatMatch_Start_Ack. */
    interface IPS2C_EatMatch_Start_Ack {

        /** PS2C_EatMatch_Start_Ack ackCode */
        ackCode?: (Server2Client.PS2C_EatMatch_Start_Ack.AckCode|null);

        /** PS2C_EatMatch_Start_Ack matchData */
        matchData?: (string|null);
    }

    /** Represents a PS2C_EatMatch_Start_Ack. */
    class PS2C_EatMatch_Start_Ack implements IPS2C_EatMatch_Start_Ack {

        /**
         * Constructs a new PS2C_EatMatch_Start_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_EatMatch_Start_Ack);

        /** PS2C_EatMatch_Start_Ack ackCode. */
        public ackCode: Server2Client.PS2C_EatMatch_Start_Ack.AckCode;

        /** PS2C_EatMatch_Start_Ack matchData. */
        public matchData: string;

        /**
         * Decodes a PS2C_EatMatch_Start_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_EatMatch_Start_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_EatMatch_Start_Ack;
    }

    namespace PS2C_EatMatch_Start_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            LessCoin = 2,
            GameTypeNotOpen = 3,
            Updating = 4,
            NeedSettle = 5,
            WaitSettle = 6
        }
    }

    /** Properties of a PS2C_EatMatch_End_Ack. */
    interface IPS2C_EatMatch_End_Ack {

        /** PS2C_EatMatch_End_Ack ackCode */
        ackCode?: (Server2Client.PS2C_EatMatch_End_Ack.AckCode|null);
    }

    /** Represents a PS2C_EatMatch_End_Ack. */
    class PS2C_EatMatch_End_Ack implements IPS2C_EatMatch_End_Ack {

        /**
         * Constructs a new PS2C_EatMatch_End_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_EatMatch_End_Ack);

        /** PS2C_EatMatch_End_Ack ackCode. */
        public ackCode: Server2Client.PS2C_EatMatch_End_Ack.AckCode;

        /**
         * Decodes a PS2C_EatMatch_End_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_EatMatch_End_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_EatMatch_End_Ack;
    }

    namespace PS2C_EatMatch_End_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            TimeError = 1,
            TokenError = 2,
            NoClientSeed = 3,
            SeedError = 4,
            NoSteps = 5,
            GridError = 6,
            StepError = 7,
            ScoreError = 8,
            NotEnoughCoin = 9,
            TimeLimit = 10,
            ScoreInvalid = 11
        }
    }

    /** Properties of a PS2C_EatMatch_RoomInfo_Ack. */
    interface IPS2C_EatMatch_RoomInfo_Ack {

        /** PS2C_EatMatch_RoomInfo_Ack ackCode */
        ackCode?: (Server2Client.PS2C_EatMatch_RoomInfo_Ack.AckCode|null);

        /** PS2C_EatMatch_RoomInfo_Ack isSettle */
        isSettle?: (boolean|null);

        /** PS2C_EatMatch_RoomInfo_Ack items */
        items?: (Server2Client.IItemInfo[]|null);

        /** PS2C_EatMatch_RoomInfo_Ack players */
        players?: (Server2Client.IMatchRoomPlayerInfo[]|null);

        /** PS2C_EatMatch_RoomInfo_Ack roomId */
        roomId?: (string|null);

        /** PS2C_EatMatch_RoomInfo_Ack historyMaxScore */
        historyMaxScore?: (number|null);
    }

    /** Represents a PS2C_EatMatch_RoomInfo_Ack. */
    class PS2C_EatMatch_RoomInfo_Ack implements IPS2C_EatMatch_RoomInfo_Ack {

        /**
         * Constructs a new PS2C_EatMatch_RoomInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_EatMatch_RoomInfo_Ack);

        /** PS2C_EatMatch_RoomInfo_Ack ackCode. */
        public ackCode: Server2Client.PS2C_EatMatch_RoomInfo_Ack.AckCode;

        /** PS2C_EatMatch_RoomInfo_Ack isSettle. */
        public isSettle: boolean;

        /** PS2C_EatMatch_RoomInfo_Ack items. */
        public items: Server2Client.IItemInfo[];

        /** PS2C_EatMatch_RoomInfo_Ack players. */
        public players: Server2Client.IMatchRoomPlayerInfo[];

        /** PS2C_EatMatch_RoomInfo_Ack roomId. */
        public roomId: string;

        /** PS2C_EatMatch_RoomInfo_Ack historyMaxScore. */
        public historyMaxScore: number;

        /**
         * Decodes a PS2C_EatMatch_RoomInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_EatMatch_RoomInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_EatMatch_RoomInfo_Ack;
    }

    namespace PS2C_EatMatch_RoomInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a MatchRoomPlayerInfo. */
    interface IMatchRoomPlayerInfo {

        /** MatchRoomPlayerInfo userId */
        userId?: (string|null);

        /** MatchRoomPlayerInfo avatar */
        avatar?: (string|null);

        /** MatchRoomPlayerInfo name */
        name?: (string|null);

        /** MatchRoomPlayerInfo skin */
        skin?: (number|null);

        /** MatchRoomPlayerInfo area */
        area?: (number|null);

        /** MatchRoomPlayerInfo reachTime */
        reachTime?: (number|null);

        /** MatchRoomPlayerInfo maxScore */
        maxScore?: (number|null);

        /** MatchRoomPlayerInfo adCode */
        adCode?: (string|null);
    }

    /** Represents a MatchRoomPlayerInfo. */
    class MatchRoomPlayerInfo implements IMatchRoomPlayerInfo {

        /**
         * Constructs a new MatchRoomPlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IMatchRoomPlayerInfo);

        /** MatchRoomPlayerInfo userId. */
        public userId: string;

        /** MatchRoomPlayerInfo avatar. */
        public avatar: string;

        /** MatchRoomPlayerInfo name. */
        public name: string;

        /** MatchRoomPlayerInfo skin. */
        public skin: number;

        /** MatchRoomPlayerInfo area. */
        public area: number;

        /** MatchRoomPlayerInfo reachTime. */
        public reachTime: number;

        /** MatchRoomPlayerInfo maxScore. */
        public maxScore: number;

        /** MatchRoomPlayerInfo adCode. */
        public adCode: string;

        /**
         * Decodes a MatchRoomPlayerInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns MatchRoomPlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.MatchRoomPlayerInfo;
    }

    /** Properties of an ItemInfo. */
    interface IItemInfo {

        /** ItemInfo ItemUid */
        ItemUid?: (string|null);

        /** ItemInfo ItemId */
        ItemId?: (number|null);

        /** ItemInfo ItemCount */
        ItemCount?: (number|null);

        /** ItemInfo CreateTime */
        CreateTime?: (number|null);

        /** ItemInfo Reason */
        Reason?: (string|null);

        /** ItemInfo ItemType */
        ItemType?: (number|null);
    }

    /** Represents an ItemInfo. */
    class ItemInfo implements IItemInfo {

        /**
         * Constructs a new ItemInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IItemInfo);

        /** ItemInfo ItemUid. */
        public ItemUid: string;

        /** ItemInfo ItemId. */
        public ItemId: number;

        /** ItemInfo ItemCount. */
        public ItemCount: number;

        /** ItemInfo CreateTime. */
        public CreateTime: number;

        /** ItemInfo Reason. */
        public Reason: string;

        /** ItemInfo ItemType. */
        public ItemType: number;

        /**
         * Decodes an ItemInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ItemInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ItemInfo;
    }

    /** Properties of a PS2C_Start_Game_Ack. */
    interface IPS2C_Start_Game_Ack {

        /** PS2C_Start_Game_Ack ackCode */
        ackCode?: (Server2Client.PS2C_Start_Game_Ack.AckCode|null);

        /** PS2C_Start_Game_Ack gameToken */
        gameToken?: (string|null);
    }

    /** Represents a PS2C_Start_Game_Ack. */
    class PS2C_Start_Game_Ack implements IPS2C_Start_Game_Ack {

        /**
         * Constructs a new PS2C_Start_Game_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_Start_Game_Ack);

        /** PS2C_Start_Game_Ack ackCode. */
        public ackCode: Server2Client.PS2C_Start_Game_Ack.AckCode;

        /** PS2C_Start_Game_Ack gameToken. */
        public gameToken: string;

        /**
         * Decodes a PS2C_Start_Game_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_Start_Game_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_Start_Game_Ack;
    }

    namespace PS2C_Start_Game_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            LessCoin = 2,
            GameTypeNotOpen = 3,
            Updating = 4,
            NeedSettle = 5,
            WaitSettle = 6
        }
    }

    /** Properties of a PS2C_End_Game_Ack. */
    interface IPS2C_End_Game_Ack {

        /** PS2C_End_Game_Ack ackCode */
        ackCode?: (Server2Client.PS2C_End_Game_Ack.AckCode|null);
    }

    /** Represents a PS2C_End_Game_Ack. */
    class PS2C_End_Game_Ack implements IPS2C_End_Game_Ack {

        /**
         * Constructs a new PS2C_End_Game_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_End_Game_Ack);

        /** PS2C_End_Game_Ack ackCode. */
        public ackCode: Server2Client.PS2C_End_Game_Ack.AckCode;

        /**
         * Decodes a PS2C_End_Game_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_End_Game_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_End_Game_Ack;
    }

    namespace PS2C_End_Game_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a PS2C_GetPlayerCoinNum_Ack. */
    interface IPS2C_GetPlayerCoinNum_Ack {

        /** PS2C_GetPlayerCoinNum_Ack ackCode */
        ackCode?: (Server2Client.PS2C_GetPlayerCoinNum_Ack.AckCode|null);

        /** PS2C_GetPlayerCoinNum_Ack coinNum */
        coinNum?: (number|null);

        /** PS2C_GetPlayerCoinNum_Ack nextRecoverTime */
        nextRecoverTime?: (number|null);
    }

    /** Represents a PS2C_GetPlayerCoinNum_Ack. */
    class PS2C_GetPlayerCoinNum_Ack implements IPS2C_GetPlayerCoinNum_Ack {

        /**
         * Constructs a new PS2C_GetPlayerCoinNum_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetPlayerCoinNum_Ack);

        /** PS2C_GetPlayerCoinNum_Ack ackCode. */
        public ackCode: Server2Client.PS2C_GetPlayerCoinNum_Ack.AckCode;

        /** PS2C_GetPlayerCoinNum_Ack coinNum. */
        public coinNum: number;

        /** PS2C_GetPlayerCoinNum_Ack nextRecoverTime. */
        public nextRecoverTime: number;

        /**
         * Decodes a PS2C_GetPlayerCoinNum_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlayerCoinNum_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetPlayerCoinNum_Ack;
    }

    namespace PS2C_GetPlayerCoinNum_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a PS2C_ClaimCoinStartAck. */
    interface IPS2C_ClaimCoinStartAck {

        /** PS2C_ClaimCoinStartAck code */
        code?: (Server2Client.PS2C_ClaimCoinStartAck.AckCode|null);

        /** PS2C_ClaimCoinStartAck adToken */
        adToken?: (string|null);

        /** PS2C_ClaimCoinStartAck adCount */
        adCount?: (number|null);
    }

    /** Represents a PS2C_ClaimCoinStartAck. */
    class PS2C_ClaimCoinStartAck implements IPS2C_ClaimCoinStartAck {

        /**
         * Constructs a new PS2C_ClaimCoinStartAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimCoinStartAck);

        /** PS2C_ClaimCoinStartAck code. */
        public code: Server2Client.PS2C_ClaimCoinStartAck.AckCode;

        /** PS2C_ClaimCoinStartAck adToken. */
        public adToken: string;

        /** PS2C_ClaimCoinStartAck adCount. */
        public adCount: number;

        /**
         * Decodes a PS2C_ClaimCoinStartAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimCoinStartAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimCoinStartAck;
    }

    namespace PS2C_ClaimCoinStartAck {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            TooManyCoins = 2,
            UpToLimit = 3
        }
    }

    /** Properties of a PS2C_ClaimCoinAck. */
    interface IPS2C_ClaimCoinAck {

        /** PS2C_ClaimCoinAck code */
        code?: (Server2Client.PS2C_ClaimCoinAck.AckCode|null);

        /** PS2C_ClaimCoinAck addCoinCount */
        addCoinCount?: (number|null);

        /** PS2C_ClaimCoinAck coinCount */
        coinCount?: (number|null);
    }

    /** Represents a PS2C_ClaimCoinAck. */
    class PS2C_ClaimCoinAck implements IPS2C_ClaimCoinAck {

        /**
         * Constructs a new PS2C_ClaimCoinAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimCoinAck);

        /** PS2C_ClaimCoinAck code. */
        public code: Server2Client.PS2C_ClaimCoinAck.AckCode;

        /** PS2C_ClaimCoinAck addCoinCount. */
        public addCoinCount: number;

        /** PS2C_ClaimCoinAck coinCount. */
        public coinCount: number;

        /**
         * Decodes a PS2C_ClaimCoinAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimCoinAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimCoinAck;
    }

    namespace PS2C_ClaimCoinAck {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            TooManyCoins = 2,
            ErrToken = 3
        }
    }

    /** Properties of a PS2C_Login. */
    interface IPS2C_Login {

        /** PS2C_Login ackCode */
        ackCode?: (Server2Client.PS2C_Login.AckCode|null);

        /** PS2C_Login matchToken */
        matchToken?: (string|null);
    }

    /** Represents a PS2C_Login. */
    class PS2C_Login implements IPS2C_Login {

        /**
         * Constructs a new PS2C_Login.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_Login);

        /** PS2C_Login ackCode. */
        public ackCode: Server2Client.PS2C_Login.AckCode;

        /** PS2C_Login matchToken. */
        public matchToken: string;

        /**
         * Decodes a PS2C_Login message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_Login
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_Login;
    }

    namespace PS2C_Login {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 35103
        }

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            InvalidPlatformCode = 2,
            NeedPlatformCode = 3
        }
    }

    /** Properties of a PS2C_ClaimDouYinSidebarAward_Ack. */
    interface IPS2C_ClaimDouYinSidebarAward_Ack {

        /** PS2C_ClaimDouYinSidebarAward_Ack code */
        code?: (Server2Client.PS2C_ClaimDouYinSidebarAward_Ack.AckCode|null);

        /** PS2C_ClaimDouYinSidebarAward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_ClaimDouYinSidebarAward_Ack. */
    class PS2C_ClaimDouYinSidebarAward_Ack implements IPS2C_ClaimDouYinSidebarAward_Ack {

        /**
         * Constructs a new PS2C_ClaimDouYinSidebarAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimDouYinSidebarAward_Ack);

        /** PS2C_ClaimDouYinSidebarAward_Ack code. */
        public code: Server2Client.PS2C_ClaimDouYinSidebarAward_Ack.AckCode;

        /** PS2C_ClaimDouYinSidebarAward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_ClaimDouYinSidebarAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimDouYinSidebarAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimDouYinSidebarAward_Ack;
    }

    namespace PS2C_ClaimDouYinSidebarAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            AlreadyReceived = 2
        }
    }

    /** Properties of a SS2C_GetDouYinSidebarAward_Ack. */
    interface ISS2C_GetDouYinSidebarAward_Ack {

        /** SS2C_GetDouYinSidebarAward_Ack code */
        code?: (Server2Client.SS2C_GetDouYinSidebarAward_Ack.AckCode|null);

        /** SS2C_GetDouYinSidebarAward_Ack isReceived */
        isReceived?: (boolean|null);

        /** SS2C_GetDouYinSidebarAward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_GetDouYinSidebarAward_Ack. */
    class SS2C_GetDouYinSidebarAward_Ack implements ISS2C_GetDouYinSidebarAward_Ack {

        /**
         * Constructs a new SS2C_GetDouYinSidebarAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetDouYinSidebarAward_Ack);

        /** SS2C_GetDouYinSidebarAward_Ack code. */
        public code: Server2Client.SS2C_GetDouYinSidebarAward_Ack.AckCode;

        /** SS2C_GetDouYinSidebarAward_Ack isReceived. */
        public isReceived: boolean;

        /** SS2C_GetDouYinSidebarAward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_GetDouYinSidebarAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetDouYinSidebarAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetDouYinSidebarAward_Ack;
    }

    namespace SS2C_GetDouYinSidebarAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a LS2C_JoinIndividualAck. */
    interface ILS2C_JoinIndividualAck {

        /** LS2C_JoinIndividualAck code */
        code?: (Server2Client.LS2C_JoinIndividualAck.AckCode|null);
    }

    /** Represents a LS2C_JoinIndividualAck. */
    class LS2C_JoinIndividualAck implements ILS2C_JoinIndividualAck {

        /**
         * Constructs a new LS2C_JoinIndividualAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_JoinIndividualAck);

        /** LS2C_JoinIndividualAck code. */
        public code: Server2Client.LS2C_JoinIndividualAck.AckCode;

        /**
         * Decodes a LS2C_JoinIndividualAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_JoinIndividualAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_JoinIndividualAck;
    }

    namespace LS2C_JoinIndividualAck {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a LS2C_GetIndividualRoomInfoAck. */
    interface ILS2C_GetIndividualRoomInfoAck {

        /** LS2C_GetIndividualRoomInfoAck code */
        code?: (Server2Client.LS2C_GetIndividualRoomInfoAck.AckCode|null);

        /** LS2C_GetIndividualRoomInfoAck runWays */
        runWays?: (Server2Client.IRunWayInfo[]|null);

        /** LS2C_GetIndividualRoomInfoAck isSettlement */
        isSettlement?: (boolean|null);

        /** LS2C_GetIndividualRoomInfoAck roomVersion */
        roomVersion?: (number|null);
    }

    /** Represents a LS2C_GetIndividualRoomInfoAck. */
    class LS2C_GetIndividualRoomInfoAck implements ILS2C_GetIndividualRoomInfoAck {

        /**
         * Constructs a new LS2C_GetIndividualRoomInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetIndividualRoomInfoAck);

        /** LS2C_GetIndividualRoomInfoAck code. */
        public code: Server2Client.LS2C_GetIndividualRoomInfoAck.AckCode;

        /** LS2C_GetIndividualRoomInfoAck runWays. */
        public runWays: Server2Client.IRunWayInfo[];

        /** LS2C_GetIndividualRoomInfoAck isSettlement. */
        public isSettlement: boolean;

        /** LS2C_GetIndividualRoomInfoAck roomVersion. */
        public roomVersion: number;

        /**
         * Decodes a LS2C_GetIndividualRoomInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetIndividualRoomInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetIndividualRoomInfoAck;
    }

    namespace LS2C_GetIndividualRoomInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            NoRoom = 2
        }
    }

    /** Properties of a RunWayInfo. */
    interface IRunWayInfo {

        /** RunWayInfo runWayType */
        runWayType?: (number|null);

        /** RunWayInfo winUid */
        winUid?: (string|null);

        /** RunWayInfo users */
        users?: (Server2Client.IRunWayUserInfo[]|null);

        /** RunWayInfo missionId */
        missionId?: (number|null);

        /** RunWayInfo end */
        end?: (number|null);

        /** RunWayInfo desc */
        desc?: (string|null);
    }

    /** Represents a RunWayInfo. */
    class RunWayInfo implements IRunWayInfo {

        /**
         * Constructs a new RunWayInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRunWayInfo);

        /** RunWayInfo runWayType. */
        public runWayType: number;

        /** RunWayInfo winUid. */
        public winUid: string;

        /** RunWayInfo users. */
        public users: Server2Client.IRunWayUserInfo[];

        /** RunWayInfo missionId. */
        public missionId: number;

        /** RunWayInfo end. */
        public end: number;

        /** RunWayInfo desc. */
        public desc: string;

        /**
         * Decodes a RunWayInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RunWayInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RunWayInfo;
    }

    /** Properties of a RunWayUserInfo. */
    interface IRunWayUserInfo {

        /** RunWayUserInfo uid */
        uid?: (string|null);

        /** RunWayUserInfo name */
        name?: (string|null);

        /** RunWayUserInfo avatar */
        avatar?: (string|null);

        /** RunWayUserInfo skin */
        skin?: (number|null);

        /** RunWayUserInfo score */
        score?: (number|null);

        /** RunWayUserInfo adCode */
        adCode?: (string|null);
    }

    /** Represents a RunWayUserInfo. */
    class RunWayUserInfo implements IRunWayUserInfo {

        /**
         * Constructs a new RunWayUserInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRunWayUserInfo);

        /** RunWayUserInfo uid. */
        public uid: string;

        /** RunWayUserInfo name. */
        public name: string;

        /** RunWayUserInfo avatar. */
        public avatar: string;

        /** RunWayUserInfo skin. */
        public skin: number;

        /** RunWayUserInfo score. */
        public score: number;

        /** RunWayUserInfo adCode. */
        public adCode: string;

        /**
         * Decodes a RunWayUserInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RunWayUserInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RunWayUserInfo;
    }

    /** Properties of a LS2C_GetIndividualPlayerInfoAck. */
    interface ILS2C_GetIndividualPlayerInfoAck {

        /** LS2C_GetIndividualPlayerInfoAck code */
        code?: (Server2Client.LS2C_GetIndividualPlayerInfoAck.AckCode|null);

        /** LS2C_GetIndividualPlayerInfoAck totalMedal */
        totalMedal?: (number|null);

        /** LS2C_GetIndividualPlayerInfoAck redeemedList */
        redeemedList?: (number[]|null);

        /** LS2C_GetIndividualPlayerInfoAck isInRoom */
        isInRoom?: (boolean|null);
    }

    /** Represents a LS2C_GetIndividualPlayerInfoAck. */
    class LS2C_GetIndividualPlayerInfoAck implements ILS2C_GetIndividualPlayerInfoAck {

        /**
         * Constructs a new LS2C_GetIndividualPlayerInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetIndividualPlayerInfoAck);

        /** LS2C_GetIndividualPlayerInfoAck code. */
        public code: Server2Client.LS2C_GetIndividualPlayerInfoAck.AckCode;

        /** LS2C_GetIndividualPlayerInfoAck totalMedal. */
        public totalMedal: number;

        /** LS2C_GetIndividualPlayerInfoAck redeemedList. */
        public redeemedList: number[];

        /** LS2C_GetIndividualPlayerInfoAck isInRoom. */
        public isInRoom: boolean;

        /**
         * Decodes a LS2C_GetIndividualPlayerInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetIndividualPlayerInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetIndividualPlayerInfoAck;
    }

    namespace LS2C_GetIndividualPlayerInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a SS2C_GetAnnualReport. */
    interface ISS2C_GetAnnualReport {

        /** SS2C_GetAnnualReport code */
        code?: (Server2Client.SS2C_GetAnnualReport.AckCode|null);

        /** SS2C_GetAnnualReport registerTime */
        registerTime?: (number|null);

        /** SS2C_GetAnnualReport passCount */
        passCount?: (number|null);

        /** SS2C_GetAnnualReport firstPassDate */
        firstPassDate?: (number|null);

        /** SS2C_GetAnnualReport earliestPassDate */
        earliestPassDate?: (number|null);

        /** SS2C_GetAnnualReport latestPassDate */
        latestPassDate?: (number|null);

        /** SS2C_GetAnnualReport totalSkinCount */
        totalSkinCount?: (number|null);

        /** SS2C_GetAnnualReport highestRankLevel */
        highestRankLevel?: (number|null);

        /** SS2C_GetAnnualReport bigWorldMoveStepCount */
        bigWorldMoveStepCount?: (number|null);

        /** SS2C_GetAnnualReport bigWorldHelpCount */
        bigWorldHelpCount?: (number|null);

        /** SS2C_GetAnnualReport bigWorldHelpedCount */
        bigWorldHelpedCount?: (number|null);

        /** SS2C_GetAnnualReport hasReceivedShareReward */
        hasReceivedShareReward?: (boolean|null);

        /** SS2C_GetAnnualReport joinPlanetTime */
        joinPlanetTime?: (number|null);

        /** SS2C_GetAnnualReport cardCount */
        cardCount?: (number|null);

        /** SS2C_GetAnnualReport mahjongWinCount */
        mahjongWinCount?: (number|null);

        /** SS2C_GetAnnualReport stackCardWinCount */
        stackCardWinCount?: (number|null);

        /** SS2C_GetAnnualReport eatGrassHistoryMaxScore */
        eatGrassHistoryMaxScore?: (number|null);

        /** SS2C_GetAnnualReport planetCoinCount */
        planetCoinCount?: (number|null);

        /** SS2C_GetAnnualReport friendCount */
        friendCount?: (number|null);

        /** SS2C_GetAnnualReport planetDonation */
        planetDonation?: (number|null);

        /** SS2C_GetAnnualReport friendNickname */
        friendNickname?: (string|null);

        /** SS2C_GetAnnualReport bigWorldTitleIds */
        bigWorldTitleIds?: (number[]|null);
    }

    /** Represents a SS2C_GetAnnualReport. */
    class SS2C_GetAnnualReport implements ISS2C_GetAnnualReport {

        /**
         * Constructs a new SS2C_GetAnnualReport.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetAnnualReport);

        /** SS2C_GetAnnualReport code. */
        public code: Server2Client.SS2C_GetAnnualReport.AckCode;

        /** SS2C_GetAnnualReport registerTime. */
        public registerTime: number;

        /** SS2C_GetAnnualReport passCount. */
        public passCount: number;

        /** SS2C_GetAnnualReport firstPassDate. */
        public firstPassDate: number;

        /** SS2C_GetAnnualReport earliestPassDate. */
        public earliestPassDate: number;

        /** SS2C_GetAnnualReport latestPassDate. */
        public latestPassDate: number;

        /** SS2C_GetAnnualReport totalSkinCount. */
        public totalSkinCount: number;

        /** SS2C_GetAnnualReport highestRankLevel. */
        public highestRankLevel: number;

        /** SS2C_GetAnnualReport bigWorldMoveStepCount. */
        public bigWorldMoveStepCount: number;

        /** SS2C_GetAnnualReport bigWorldHelpCount. */
        public bigWorldHelpCount: number;

        /** SS2C_GetAnnualReport bigWorldHelpedCount. */
        public bigWorldHelpedCount: number;

        /** SS2C_GetAnnualReport hasReceivedShareReward. */
        public hasReceivedShareReward: boolean;

        /** SS2C_GetAnnualReport joinPlanetTime. */
        public joinPlanetTime: number;

        /** SS2C_GetAnnualReport cardCount. */
        public cardCount: number;

        /** SS2C_GetAnnualReport mahjongWinCount. */
        public mahjongWinCount: number;

        /** SS2C_GetAnnualReport stackCardWinCount. */
        public stackCardWinCount: number;

        /** SS2C_GetAnnualReport eatGrassHistoryMaxScore. */
        public eatGrassHistoryMaxScore: number;

        /** SS2C_GetAnnualReport planetCoinCount. */
        public planetCoinCount: number;

        /** SS2C_GetAnnualReport friendCount. */
        public friendCount: number;

        /** SS2C_GetAnnualReport planetDonation. */
        public planetDonation: number;

        /** SS2C_GetAnnualReport friendNickname. */
        public friendNickname: string;

        /** SS2C_GetAnnualReport bigWorldTitleIds. */
        public bigWorldTitleIds: number[];

        /**
         * Decodes a SS2C_GetAnnualReport message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetAnnualReport
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetAnnualReport;
    }

    namespace SS2C_GetAnnualReport {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a FS2C_AddFriend_Ack. */
    interface IFS2C_AddFriend_Ack {

        /** FS2C_AddFriend_Ack code */
        code?: (Server2Client.FS2C_AddFriend_Ack.AckCode|null);
    }

    /** Represents a FS2C_AddFriend_Ack. */
    class FS2C_AddFriend_Ack implements IFS2C_AddFriend_Ack {

        /**
         * Constructs a new FS2C_AddFriend_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_AddFriend_Ack);

        /** FS2C_AddFriend_Ack code. */
        public code: Server2Client.FS2C_AddFriend_Ack.AckCode;

        /**
         * Decodes a FS2C_AddFriend_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_AddFriend_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_AddFriend_Ack;
    }

    namespace FS2C_AddFriend_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            Repeated = 2,
            OwnFriendFull = 3,
            ApplyLimit = 4,
            FidNull = 5,
            FidErr = 6,
            FriendCountLimit = 7,
            AlreadyFriends = 8,
            IsMyFriend = 9
        }
    }

    /** Properties of a FS2C_RemoveFriend_Ack. */
    interface IFS2C_RemoveFriend_Ack {

        /** FS2C_RemoveFriend_Ack code */
        code?: (Server2Client.FS2C_RemoveFriend_Ack.AckCode|null);
    }

    /** Represents a FS2C_RemoveFriend_Ack. */
    class FS2C_RemoveFriend_Ack implements IFS2C_RemoveFriend_Ack {

        /**
         * Constructs a new FS2C_RemoveFriend_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_RemoveFriend_Ack);

        /** FS2C_RemoveFriend_Ack code. */
        public code: Server2Client.FS2C_RemoveFriend_Ack.AckCode;

        /**
         * Decodes a FS2C_RemoveFriend_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_RemoveFriend_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_RemoveFriend_Ack;
    }

    namespace FS2C_RemoveFriend_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            Repeated = 2,
            FidNull = 3,
            FidErr = 4
        }
    }

    /** Properties of a SS2C_SearchFriends_Ack. */
    interface ISS2C_SearchFriends_Ack {

        /** SS2C_SearchFriends_Ack code */
        code?: (Server2Client.SS2C_SearchFriends_Ack.AckCode|null);

        /** SS2C_SearchFriends_Ack userInfo */
        userInfo?: (Server2Client.IFriendUserInfo|null);
    }

    /** Represents a SS2C_SearchFriends_Ack. */
    class SS2C_SearchFriends_Ack implements ISS2C_SearchFriends_Ack {

        /**
         * Constructs a new SS2C_SearchFriends_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_SearchFriends_Ack);

        /** SS2C_SearchFriends_Ack code. */
        public code: Server2Client.SS2C_SearchFriends_Ack.AckCode;

        /** SS2C_SearchFriends_Ack userInfo. */
        public userInfo?: (Server2Client.IFriendUserInfo|null);

        /**
         * Decodes a SS2C_SearchFriends_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_SearchFriends_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_SearchFriends_Ack;
    }

    namespace SS2C_SearchFriends_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            Repeated = 2,
            NoExists = 3,
            Oneself = 4,
            SerialInvalid = 5
        }
    }

    /** Properties of a FS2C_RecommendFriends_Ack. */
    interface IFS2C_RecommendFriends_Ack {

        /** FS2C_RecommendFriends_Ack code */
        code?: (Server2Client.FS2C_RecommendFriends_Ack.AckCode|null);

        /** FS2C_RecommendFriends_Ack userInfo */
        userInfo?: (Server2Client.IFriendUserInfo[]|null);
    }

    /** Represents a FS2C_RecommendFriends_Ack. */
    class FS2C_RecommendFriends_Ack implements IFS2C_RecommendFriends_Ack {

        /**
         * Constructs a new FS2C_RecommendFriends_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_RecommendFriends_Ack);

        /** FS2C_RecommendFriends_Ack code. */
        public code: Server2Client.FS2C_RecommendFriends_Ack.AckCode;

        /** FS2C_RecommendFriends_Ack userInfo. */
        public userInfo: Server2Client.IFriendUserInfo[];

        /**
         * Decodes a FS2C_RecommendFriends_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_RecommendFriends_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_RecommendFriends_Ack;
    }

    namespace FS2C_RecommendFriends_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a FS2C_TopSettingFriend_Ack. */
    interface IFS2C_TopSettingFriend_Ack {

        /** FS2C_TopSettingFriend_Ack code */
        code?: (Server2Client.FS2C_TopSettingFriend_Ack.AckCode|null);
    }

    /** Represents a FS2C_TopSettingFriend_Ack. */
    class FS2C_TopSettingFriend_Ack implements IFS2C_TopSettingFriend_Ack {

        /**
         * Constructs a new FS2C_TopSettingFriend_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_TopSettingFriend_Ack);

        /** FS2C_TopSettingFriend_Ack code. */
        public code: Server2Client.FS2C_TopSettingFriend_Ack.AckCode;

        /**
         * Decodes a FS2C_TopSettingFriend_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_TopSettingFriend_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_TopSettingFriend_Ack;
    }

    namespace FS2C_TopSettingFriend_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            FidNull = 2,
            FidErr = 3
        }
    }

    /** Properties of a FS2C_HandleApply_Ack. */
    interface IFS2C_HandleApply_Ack {

        /** FS2C_HandleApply_Ack code */
        code?: (Server2Client.FS2C_HandleApply_Ack.AckCode|null);
    }

    /** Represents a FS2C_HandleApply_Ack. */
    class FS2C_HandleApply_Ack implements IFS2C_HandleApply_Ack {

        /**
         * Constructs a new FS2C_HandleApply_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_HandleApply_Ack);

        /** FS2C_HandleApply_Ack code. */
        public code: Server2Client.FS2C_HandleApply_Ack.AckCode;

        /**
         * Decodes a FS2C_HandleApply_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_HandleApply_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_HandleApply_Ack;
    }

    namespace FS2C_HandleApply_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            Limit = 2,
            FidNull = 3,
            FidErr = 4,
            OwnFriendFull = 5
        }
    }

    /** Properties of a FS2C_FriendList_Ack. */
    interface IFS2C_FriendList_Ack {

        /** FS2C_FriendList_Ack code */
        code?: (Server2Client.FS2C_FriendList_Ack.AckCode|null);

        /** FS2C_FriendList_Ack userInfo */
        userInfo?: (Server2Client.IFriendUserInfo[]|null);
    }

    /** Represents a FS2C_FriendList_Ack. */
    class FS2C_FriendList_Ack implements IFS2C_FriendList_Ack {

        /**
         * Constructs a new FS2C_FriendList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_FriendList_Ack);

        /** FS2C_FriendList_Ack code. */
        public code: Server2Client.FS2C_FriendList_Ack.AckCode;

        /** FS2C_FriendList_Ack userInfo. */
        public userInfo: Server2Client.IFriendUserInfo[];

        /**
         * Decodes a FS2C_FriendList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_FriendList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_FriendList_Ack;
    }

    namespace FS2C_FriendList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a FS2C_ApproveList_Ack. */
    interface IFS2C_ApproveList_Ack {

        /** FS2C_ApproveList_Ack code */
        code?: (Server2Client.FS2C_ApproveList_Ack.AckCode|null);

        /** FS2C_ApproveList_Ack userInfo */
        userInfo?: (Server2Client.IFriendUserInfo[]|null);
    }

    /** Represents a FS2C_ApproveList_Ack. */
    class FS2C_ApproveList_Ack implements IFS2C_ApproveList_Ack {

        /**
         * Constructs a new FS2C_ApproveList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_ApproveList_Ack);

        /** FS2C_ApproveList_Ack code. */
        public code: Server2Client.FS2C_ApproveList_Ack.AckCode;

        /** FS2C_ApproveList_Ack userInfo. */
        public userInfo: Server2Client.IFriendUserInfo[];

        /**
         * Decodes a FS2C_ApproveList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_ApproveList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_ApproveList_Ack;
    }

    namespace FS2C_ApproveList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a FriendUserInfo. */
    interface IFriendUserInfo {

        /** FriendUserInfo fid */
        fid?: (string|null);

        /** FriendUserInfo name */
        name?: (string|null);

        /** FriendUserInfo avatar */
        avatar?: (string|null);

        /** FriendUserInfo skin */
        skin?: (number|null);

        /** FriendUserInfo lastLoginTime */
        lastLoginTime?: (number|null);

        /** FriendUserInfo adCode */
        adCode?: (string|null);

        /** FriendUserInfo skinCount */
        skinCount?: (number|null);

        /** FriendUserInfo division */
        division?: (number|null);

        /** FriendUserInfo toppingTime */
        toppingTime?: (number|null);

        /** FriendUserInfo planetName */
        planetName?: (string|null);

        /** FriendUserInfo winCount */
        winCount?: (number|null);

        /** FriendUserInfo topicCount */
        topicCount?: (number|null);
    }

    /** Represents a FriendUserInfo. */
    class FriendUserInfo implements IFriendUserInfo {

        /**
         * Constructs a new FriendUserInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFriendUserInfo);

        /** FriendUserInfo fid. */
        public fid: string;

        /** FriendUserInfo name. */
        public name: string;

        /** FriendUserInfo avatar. */
        public avatar: string;

        /** FriendUserInfo skin. */
        public skin: number;

        /** FriendUserInfo lastLoginTime. */
        public lastLoginTime: number;

        /** FriendUserInfo adCode. */
        public adCode: string;

        /** FriendUserInfo skinCount. */
        public skinCount: number;

        /** FriendUserInfo division. */
        public division: number;

        /** FriendUserInfo toppingTime. */
        public toppingTime: number;

        /** FriendUserInfo planetName. */
        public planetName: string;

        /** FriendUserInfo winCount. */
        public winCount: number;

        /** FriendUserInfo topicCount. */
        public topicCount: number;

        /**
         * Decodes a FriendUserInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FriendUserInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FriendUserInfo;
    }

    /** Properties of an OfferInfo. */
    interface IOfferInfo {

        /** OfferInfo OfferId */
        OfferId?: (string|null);

        /** OfferInfo uid */
        uid?: (string|null);

        /** OfferInfo name */
        name?: (string|null);

        /** OfferInfo avatar */
        avatar?: (string|null);

        /** OfferInfo adCode */
        adCode?: (string|null);

        /** OfferInfo wordsId */
        wordsId?: (number[]|null);

        /** OfferInfo params */
        params?: (string[]|null);

        /** OfferInfo isInPlanet */
        isInPlanet?: (boolean|null);

        /** OfferInfo planetId */
        planetId?: (string|null);

        /** OfferInfo timestamps */
        timestamps?: (number|null);
    }

    /** Represents an OfferInfo. */
    class OfferInfo implements IOfferInfo {

        /**
         * Constructs a new OfferInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IOfferInfo);

        /** OfferInfo OfferId. */
        public OfferId: string;

        /** OfferInfo uid. */
        public uid: string;

        /** OfferInfo name. */
        public name: string;

        /** OfferInfo avatar. */
        public avatar: string;

        /** OfferInfo adCode. */
        public adCode: string;

        /** OfferInfo wordsId. */
        public wordsId: number[];

        /** OfferInfo params. */
        public params: string[];

        /** OfferInfo isInPlanet. */
        public isInPlanet: boolean;

        /** OfferInfo planetId. */
        public planetId: string;

        /** OfferInfo timestamps. */
        public timestamps: number;

        /**
         * Decodes an OfferInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns OfferInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.OfferInfo;
    }

    /** Properties of a SS2C_GetPlanetOfferInfoAck. */
    interface ISS2C_GetPlanetOfferInfoAck {

        /** SS2C_GetPlanetOfferInfoAck code */
        code?: (Server2Client.SS2C_GetPlanetOfferInfoAck.AckCode|null);

        /** SS2C_GetPlanetOfferInfoAck list */
        list?: (Server2Client.IOfferInfo[]|null);

        /** SS2C_GetPlanetOfferInfoAck lastTime */
        lastTime?: (number|null);
    }

    /** Represents a SS2C_GetPlanetOfferInfoAck. */
    class SS2C_GetPlanetOfferInfoAck implements ISS2C_GetPlanetOfferInfoAck {

        /**
         * Constructs a new SS2C_GetPlanetOfferInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetPlanetOfferInfoAck);

        /** SS2C_GetPlanetOfferInfoAck code. */
        public code: Server2Client.SS2C_GetPlanetOfferInfoAck.AckCode;

        /** SS2C_GetPlanetOfferInfoAck list. */
        public list: Server2Client.IOfferInfo[];

        /** SS2C_GetPlanetOfferInfoAck lastTime. */
        public lastTime: number;

        /**
         * Decodes a SS2C_GetPlanetOfferInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetPlanetOfferInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetPlanetOfferInfoAck;
    }

    namespace SS2C_GetPlanetOfferInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a SS2C_GetPlanetOfferUserInfoAck. */
    interface ISS2C_GetPlanetOfferUserInfoAck {

        /** SS2C_GetPlanetOfferUserInfoAck code */
        code?: (Server2Client.SS2C_GetPlanetOfferUserInfoAck.AckCode|null);

        /** SS2C_GetPlanetOfferUserInfoAck job */
        job?: (number|null);

        /** SS2C_GetPlanetOfferUserInfoAck planetName */
        planetName?: (string|null);

        /** SS2C_GetPlanetOfferUserInfoAck skinLimitType */
        skinLimitType?: (number|null);

        /** SS2C_GetPlanetOfferUserInfoAck mainWinCount */
        mainWinCount?: (number|null);
    }

    /** Represents a SS2C_GetPlanetOfferUserInfoAck. */
    class SS2C_GetPlanetOfferUserInfoAck implements ISS2C_GetPlanetOfferUserInfoAck {

        /**
         * Constructs a new SS2C_GetPlanetOfferUserInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetPlanetOfferUserInfoAck);

        /** SS2C_GetPlanetOfferUserInfoAck code. */
        public code: Server2Client.SS2C_GetPlanetOfferUserInfoAck.AckCode;

        /** SS2C_GetPlanetOfferUserInfoAck job. */
        public job: number;

        /** SS2C_GetPlanetOfferUserInfoAck planetName. */
        public planetName: string;

        /** SS2C_GetPlanetOfferUserInfoAck skinLimitType. */
        public skinLimitType: number;

        /** SS2C_GetPlanetOfferUserInfoAck mainWinCount. */
        public mainWinCount: number;

        /**
         * Decodes a SS2C_GetPlanetOfferUserInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetPlanetOfferUserInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetPlanetOfferUserInfoAck;
    }

    namespace SS2C_GetPlanetOfferUserInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            InCD = 2
        }
    }

    /** Properties of a PS2C_GetPlanetOfferPlanetInfoAck. */
    interface IPS2C_GetPlanetOfferPlanetInfoAck {

        /** PS2C_GetPlanetOfferPlanetInfoAck code */
        code?: (Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.AckCode|null);

        /** PS2C_GetPlanetOfferPlanetInfoAck planet */
        planet?: (Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IPlanetInfo|null);
    }

    /** Represents a PS2C_GetPlanetOfferPlanetInfoAck. */
    class PS2C_GetPlanetOfferPlanetInfoAck implements IPS2C_GetPlanetOfferPlanetInfoAck {

        /**
         * Constructs a new PS2C_GetPlanetOfferPlanetInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetPlanetOfferPlanetInfoAck);

        /** PS2C_GetPlanetOfferPlanetInfoAck code. */
        public code: Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.AckCode;

        /** PS2C_GetPlanetOfferPlanetInfoAck planet. */
        public planet?: (Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IPlanetInfo|null);

        /**
         * Decodes a PS2C_GetPlanetOfferPlanetInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlanetOfferPlanetInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetPlanetOfferPlanetInfoAck;
    }

    namespace PS2C_GetPlanetOfferPlanetInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            OfferEmpty = 2
        }

        /** Properties of a MemberInfo. */
        interface IMemberInfo {

            /** MemberInfo name */
            name?: (string|null);

            /** MemberInfo avatar */
            avatar?: (string|null);

            /** MemberInfo skin */
            skin?: (number|null);

            /** MemberInfo adCode */
            adCode?: (string|null);
        }

        /** Represents a MemberInfo. */
        class MemberInfo implements IMemberInfo {

            /**
             * Constructs a new MemberInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IMemberInfo);

            /** MemberInfo name. */
            public name: string;

            /** MemberInfo avatar. */
            public avatar: string;

            /** MemberInfo skin. */
            public skin: number;

            /** MemberInfo adCode. */
            public adCode: string;

            /**
             * Decodes a MemberInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MemberInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.MemberInfo;
        }

        /** Properties of a PlanetInfo. */
        interface IPlanetInfo {

            /** PlanetInfo planetId */
            planetId?: (string|null);

            /** PlanetInfo level */
            level?: (number|null);

            /** PlanetInfo exp */
            exp?: (number|null);

            /** PlanetInfo name */
            name?: (string|null);

            /** PlanetInfo joinLimit */
            joinLimit?: (number|null);

            /** PlanetInfo skinLimitType */
            skinLimitType?: (number|null);

            /** PlanetInfo members */
            members?: (Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IMemberInfo[]|null);
        }

        /** Represents a PlanetInfo. */
        class PlanetInfo implements IPlanetInfo {

            /**
             * Constructs a new PlanetInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IPlanetInfo);

            /** PlanetInfo planetId. */
            public planetId: string;

            /** PlanetInfo level. */
            public level: number;

            /** PlanetInfo exp. */
            public exp: number;

            /** PlanetInfo name. */
            public name: string;

            /** PlanetInfo joinLimit. */
            public joinLimit: number;

            /** PlanetInfo skinLimitType. */
            public skinLimitType: number;

            /** PlanetInfo members. */
            public members: Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.IMemberInfo[];

            /**
             * Decodes a PlanetInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns PlanetInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetPlanetOfferPlanetInfoAck.PlanetInfo;
        }
    }

    /** Properties of a SS2C_GetPlanetOfferPlayerInfoAck. */
    interface ISS2C_GetPlanetOfferPlayerInfoAck {

        /** SS2C_GetPlanetOfferPlayerInfoAck code */
        code?: (Server2Client.SS2C_GetPlanetOfferPlayerInfoAck.AckCode|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck name */
        name?: (string|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck avatar */
        avatar?: (string|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck skin */
        skin?: (number|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck adCode */
        adCode?: (string|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck skinNum */
        skinNum?: (number|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck mainWinCount */
        mainWinCount?: (number|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck worldWinCount */
        worldWinCount?: (number|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck planetName */
        planetName?: (string|null);

        /** SS2C_GetPlanetOfferPlayerInfoAck lastLoginTimestamps */
        lastLoginTimestamps?: (number|null);
    }

    /** Represents a SS2C_GetPlanetOfferPlayerInfoAck. */
    class SS2C_GetPlanetOfferPlayerInfoAck implements ISS2C_GetPlanetOfferPlayerInfoAck {

        /**
         * Constructs a new SS2C_GetPlanetOfferPlayerInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetPlanetOfferPlayerInfoAck);

        /** SS2C_GetPlanetOfferPlayerInfoAck code. */
        public code: Server2Client.SS2C_GetPlanetOfferPlayerInfoAck.AckCode;

        /** SS2C_GetPlanetOfferPlayerInfoAck name. */
        public name: string;

        /** SS2C_GetPlanetOfferPlayerInfoAck avatar. */
        public avatar: string;

        /** SS2C_GetPlanetOfferPlayerInfoAck skin. */
        public skin: number;

        /** SS2C_GetPlanetOfferPlayerInfoAck adCode. */
        public adCode: string;

        /** SS2C_GetPlanetOfferPlayerInfoAck skinNum. */
        public skinNum: number;

        /** SS2C_GetPlanetOfferPlayerInfoAck mainWinCount. */
        public mainWinCount: number;

        /** SS2C_GetPlanetOfferPlayerInfoAck worldWinCount. */
        public worldWinCount: number;

        /** SS2C_GetPlanetOfferPlayerInfoAck planetName. */
        public planetName: string;

        /** SS2C_GetPlanetOfferPlayerInfoAck lastLoginTimestamps. */
        public lastLoginTimestamps: number;

        /**
         * Decodes a SS2C_GetPlanetOfferPlayerInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetPlanetOfferPlayerInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetPlanetOfferPlayerInfoAck;
    }

    namespace SS2C_GetPlanetOfferPlayerInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            OfferEmpty = 2
        }
    }

    /** Properties of a SS2C_SendPlanetOfferRecruitmentAck. */
    interface ISS2C_SendPlanetOfferRecruitmentAck {

        /** SS2C_SendPlanetOfferRecruitmentAck code */
        code?: (Server2Client.SS2C_SendPlanetOfferRecruitmentAck.AckCode|null);

        /** SS2C_SendPlanetOfferRecruitmentAck info */
        info?: (Server2Client.IOfferInfo|null);

        /** SS2C_SendPlanetOfferRecruitmentAck lastTime */
        lastTime?: (number|null);
    }

    /** Represents a SS2C_SendPlanetOfferRecruitmentAck. */
    class SS2C_SendPlanetOfferRecruitmentAck implements ISS2C_SendPlanetOfferRecruitmentAck {

        /**
         * Constructs a new SS2C_SendPlanetOfferRecruitmentAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_SendPlanetOfferRecruitmentAck);

        /** SS2C_SendPlanetOfferRecruitmentAck code. */
        public code: Server2Client.SS2C_SendPlanetOfferRecruitmentAck.AckCode;

        /** SS2C_SendPlanetOfferRecruitmentAck info. */
        public info?: (Server2Client.IOfferInfo|null);

        /** SS2C_SendPlanetOfferRecruitmentAck lastTime. */
        public lastTime: number;

        /**
         * Decodes a SS2C_SendPlanetOfferRecruitmentAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_SendPlanetOfferRecruitmentAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_SendPlanetOfferRecruitmentAck;
    }

    namespace SS2C_SendPlanetOfferRecruitmentAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            InCD = 2,
            IsNotManager = 3,
            IsManager = 4,
            ServerLimit = 5
        }
    }

    /** Properties of a SS2C_SendPlanetOfferAck. */
    interface ISS2C_SendPlanetOfferAck {

        /** SS2C_SendPlanetOfferAck code */
        code?: (Server2Client.SS2C_SendPlanetOfferAck.AckCode|null);
    }

    /** Represents a SS2C_SendPlanetOfferAck. */
    class SS2C_SendPlanetOfferAck implements ISS2C_SendPlanetOfferAck {

        /**
         * Constructs a new SS2C_SendPlanetOfferAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_SendPlanetOfferAck);

        /** SS2C_SendPlanetOfferAck code. */
        public code: Server2Client.SS2C_SendPlanetOfferAck.AckCode;

        /**
         * Decodes a SS2C_SendPlanetOfferAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_SendPlanetOfferAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_SendPlanetOfferAck;
    }

    namespace SS2C_SendPlanetOfferAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            OfferEmpty = 2,
            IsNotManager = 3,
            InviteFail = 4,
            TooMany = 5,
            AlreadySendToUser = 6
        }
    }

    /** Properties of a SS2C_UserDailyStatus_Ack. */
    interface ISS2C_UserDailyStatus_Ack {

        /** SS2C_UserDailyStatus_Ack code */
        code?: (Server2Client.SS2C_UserDailyStatus_Ack.AckCode|null);

        /** SS2C_UserDailyStatus_Ack todayRecordScreenAward */
        todayRecordScreenAward?: (boolean|null);
    }

    /** Represents a SS2C_UserDailyStatus_Ack. */
    class SS2C_UserDailyStatus_Ack implements ISS2C_UserDailyStatus_Ack {

        /**
         * Constructs a new SS2C_UserDailyStatus_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_UserDailyStatus_Ack);

        /** SS2C_UserDailyStatus_Ack code. */
        public code: Server2Client.SS2C_UserDailyStatus_Ack.AckCode;

        /** SS2C_UserDailyStatus_Ack todayRecordScreenAward. */
        public todayRecordScreenAward: boolean;

        /**
         * Decodes a SS2C_UserDailyStatus_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_UserDailyStatus_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_UserDailyStatus_Ack;
    }

    namespace SS2C_UserDailyStatus_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a PS2C_ClaimScreenRecordingAward_Ack. */
    interface IPS2C_ClaimScreenRecordingAward_Ack {

        /** PS2C_ClaimScreenRecordingAward_Ack code */
        code?: (Server2Client.PS2C_ClaimScreenRecordingAward_Ack.AckCode|null);

        /** PS2C_ClaimScreenRecordingAward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_ClaimScreenRecordingAward_Ack. */
    class PS2C_ClaimScreenRecordingAward_Ack implements IPS2C_ClaimScreenRecordingAward_Ack {

        /**
         * Constructs a new PS2C_ClaimScreenRecordingAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimScreenRecordingAward_Ack);

        /** PS2C_ClaimScreenRecordingAward_Ack code. */
        public code: Server2Client.PS2C_ClaimScreenRecordingAward_Ack.AckCode;

        /** PS2C_ClaimScreenRecordingAward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_ClaimScreenRecordingAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimScreenRecordingAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimScreenRecordingAward_Ack;
    }

    namespace PS2C_ClaimScreenRecordingAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            AlreadyReceived = 2
        }
    }

    /** Properties of a SS2C_AnnualReportSharedAward. */
    interface ISS2C_AnnualReportSharedAward {

        /** SS2C_AnnualReportSharedAward code */
        code?: (Server2Client.SS2C_AnnualReportSharedAward.AckCode|null);
    }

    /** Represents a SS2C_AnnualReportSharedAward. */
    class SS2C_AnnualReportSharedAward implements ISS2C_AnnualReportSharedAward {

        /**
         * Constructs a new SS2C_AnnualReportSharedAward.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_AnnualReportSharedAward);

        /** SS2C_AnnualReportSharedAward code. */
        public code: Server2Client.SS2C_AnnualReportSharedAward.AckCode;

        /**
         * Decodes a SS2C_AnnualReportSharedAward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_AnnualReportSharedAward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_AnnualReportSharedAward;
    }

    namespace SS2C_AnnualReportSharedAward {

        /** AckCode enum. */
        enum AckCode {
            FailAlreadyShared = 0,
            Success = -1
        }
    }

    /** Properties of a SS2C_RallyLogin_Ack. */
    interface ISS2C_RallyLogin_Ack {

        /** SS2C_RallyLogin_Ack code */
        code?: (Server2Client.SS2C_RallyLogin_Ack.AckCode|null);

        /** SS2C_RallyLogin_Ack token */
        token?: (string|null);

        /** SS2C_RallyLogin_Ack endTime */
        endTime?: (number|null);
    }

    /** Represents a SS2C_RallyLogin_Ack. */
    class SS2C_RallyLogin_Ack implements ISS2C_RallyLogin_Ack {

        /**
         * Constructs a new SS2C_RallyLogin_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_RallyLogin_Ack);

        /** SS2C_RallyLogin_Ack code. */
        public code: Server2Client.SS2C_RallyLogin_Ack.AckCode;

        /** SS2C_RallyLogin_Ack token. */
        public token: string;

        /** SS2C_RallyLogin_Ack endTime. */
        public endTime: number;

        /**
         * Decodes a SS2C_RallyLogin_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_RallyLogin_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_RallyLogin_Ack;
    }

    namespace SS2C_RallyLogin_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ParamInvalid = 2,
            ActivityNotOpen = 3
        }
    }

    /** Properties of a SS2C_ZodiacModeInfo. */
    interface ISS2C_ZodiacModeInfo {

        /** SS2C_ZodiacModeInfo code */
        code?: (Server2Client.SS2C_ZodiacModeInfo.AckCode|null);

        /** SS2C_ZodiacModeInfo selectZodiac */
        selectZodiac?: (number|null);

        /** SS2C_ZodiacModeInfo recommendZodiac */
        recommendZodiac?: (number|null);

        /** SS2C_ZodiacModeInfo todayPassed */
        todayPassed?: (boolean|null);
    }

    /** Represents a SS2C_ZodiacModeInfo. */
    class SS2C_ZodiacModeInfo implements ISS2C_ZodiacModeInfo {

        /**
         * Constructs a new SS2C_ZodiacModeInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_ZodiacModeInfo);

        /** SS2C_ZodiacModeInfo code. */
        public code: Server2Client.SS2C_ZodiacModeInfo.AckCode;

        /** SS2C_ZodiacModeInfo selectZodiac. */
        public selectZodiac: number;

        /** SS2C_ZodiacModeInfo recommendZodiac. */
        public recommendZodiac: number;

        /** SS2C_ZodiacModeInfo todayPassed. */
        public todayPassed: boolean;

        /**
         * Decodes a SS2C_ZodiacModeInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_ZodiacModeInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_ZodiacModeInfo;
    }

    namespace SS2C_ZodiacModeInfo {

        /** AckCode enum. */
        enum AckCode {
            ParamsErr = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetZodiacMatchInfo_Ack. */
    interface ILS2C_GetZodiacMatchInfo_Ack {

        /** LS2C_GetZodiacMatchInfo_Ack code */
        code?: (Server2Client.LS2C_GetZodiacMatchInfo_Ack.AckCode|null);

        /** LS2C_GetZodiacMatchInfo_Ack lastMatchTime */
        lastMatchTime?: (string|null);

        /** LS2C_GetZodiacMatchInfo_Ack items */
        items?: (Server2Client.IItemInfo[]|null);

        /** LS2C_GetZodiacMatchInfo_Ack zodiacData */
        zodiacData?: (Server2Client.IZodiacData[]|null);
    }

    /** Represents a LS2C_GetZodiacMatchInfo_Ack. */
    class LS2C_GetZodiacMatchInfo_Ack implements ILS2C_GetZodiacMatchInfo_Ack {

        /**
         * Constructs a new LS2C_GetZodiacMatchInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetZodiacMatchInfo_Ack);

        /** LS2C_GetZodiacMatchInfo_Ack code. */
        public code: Server2Client.LS2C_GetZodiacMatchInfo_Ack.AckCode;

        /** LS2C_GetZodiacMatchInfo_Ack lastMatchTime. */
        public lastMatchTime: string;

        /** LS2C_GetZodiacMatchInfo_Ack items. */
        public items: Server2Client.IItemInfo[];

        /** LS2C_GetZodiacMatchInfo_Ack zodiacData. */
        public zodiacData: Server2Client.IZodiacData[];

        /**
         * Decodes a LS2C_GetZodiacMatchInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetZodiacMatchInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetZodiacMatchInfo_Ack;
    }

    namespace LS2C_GetZodiacMatchInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            ParamsErr = 0,
            Success = 1
        }
    }

    /** Properties of a ZodiacData. */
    interface IZodiacData {

        /** ZodiacData zodiac */
        zodiac?: (number|null);

        /** ZodiacData winCount */
        winCount?: (number|null);
    }

    /** Represents a ZodiacData. */
    class ZodiacData implements IZodiacData {

        /**
         * Constructs a new ZodiacData.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IZodiacData);

        /** ZodiacData zodiac. */
        public zodiac: number;

        /** ZodiacData winCount. */
        public winCount: number;

        /**
         * Decodes a ZodiacData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ZodiacData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ZodiacData;
    }

    /** Properties of a LS2C_GetBlessingInfo_Ack. */
    interface ILS2C_GetBlessingInfo_Ack {

        /** LS2C_GetBlessingInfo_Ack code */
        code?: (Server2Client.LS2C_GetBlessingInfo_Ack.AckCode|null);

        /** LS2C_GetBlessingInfo_Ack days */
        days?: (number|null);

        /** LS2C_GetBlessingInfo_Ack records */
        records?: (Server2Client.ICheckinData[]|null);
    }

    /** Represents a LS2C_GetBlessingInfo_Ack. */
    class LS2C_GetBlessingInfo_Ack implements ILS2C_GetBlessingInfo_Ack {

        /**
         * Constructs a new LS2C_GetBlessingInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetBlessingInfo_Ack);

        /** LS2C_GetBlessingInfo_Ack code. */
        public code: Server2Client.LS2C_GetBlessingInfo_Ack.AckCode;

        /** LS2C_GetBlessingInfo_Ack days. */
        public days: number;

        /** LS2C_GetBlessingInfo_Ack records. */
        public records: Server2Client.ICheckinData[];

        /**
         * Decodes a LS2C_GetBlessingInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetBlessingInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBlessingInfo_Ack;
    }

    namespace LS2C_GetBlessingInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityEnd = 2
        }
    }

    /** Properties of a CheckinData. */
    interface ICheckinData {

        /** CheckinData days */
        days?: (number|null);

        /** CheckinData status */
        status?: (Server2Client.CheckinData.CheckinStatus|null);

        /** CheckinData items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a CheckinData. */
    class CheckinData implements ICheckinData {

        /**
         * Constructs a new CheckinData.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ICheckinData);

        /** CheckinData days. */
        public days: number;

        /** CheckinData status. */
        public status: Server2Client.CheckinData.CheckinStatus;

        /** CheckinData items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a CheckinData message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CheckinData
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.CheckinData;
    }

    namespace CheckinData {

        /** CheckinStatus enum. */
        enum CheckinStatus {
            NotCheckedIn = 0,
            CheckedInWithoutAward = 1,
            CheckedInWithAward = 2,
            ResigningAward = 3
        }
    }

    /** Properties of a LS2C_GetBlessingAward_Ack. */
    interface ILS2C_GetBlessingAward_Ack {

        /** LS2C_GetBlessingAward_Ack code */
        code?: (Server2Client.LS2C_GetBlessingAward_Ack.AckCode|null);

        /** LS2C_GetBlessingAward_Ack days */
        days?: (number|null);

        /** LS2C_GetBlessingAward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetBlessingAward_Ack. */
    class LS2C_GetBlessingAward_Ack implements ILS2C_GetBlessingAward_Ack {

        /**
         * Constructs a new LS2C_GetBlessingAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetBlessingAward_Ack);

        /** LS2C_GetBlessingAward_Ack code. */
        public code: Server2Client.LS2C_GetBlessingAward_Ack.AckCode;

        /** LS2C_GetBlessingAward_Ack days. */
        public days: number;

        /** LS2C_GetBlessingAward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetBlessingAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetBlessingAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBlessingAward_Ack;
    }

    namespace LS2C_GetBlessingAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityEnd = 2,
            NoHaveAward = 3,
            Repeated = 4,
            DiamondNotEnough = 5
        }
    }

    /** Properties of a LS2C_JoinRaceCarAck. */
    interface ILS2C_JoinRaceCarAck {

        /** LS2C_JoinRaceCarAck code */
        code?: (Server2Client.LS2C_JoinRaceCarAck.AckCode|null);
    }

    /** Represents a LS2C_JoinRaceCarAck. */
    class LS2C_JoinRaceCarAck implements ILS2C_JoinRaceCarAck {

        /**
         * Constructs a new LS2C_JoinRaceCarAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_JoinRaceCarAck);

        /** LS2C_JoinRaceCarAck code. */
        public code: Server2Client.LS2C_JoinRaceCarAck.AckCode;

        /**
         * Decodes a LS2C_JoinRaceCarAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_JoinRaceCarAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_JoinRaceCarAck;
    }

    namespace LS2C_JoinRaceCarAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a RaceCarRunWayInfo. */
    interface IRaceCarRunWayInfo {

        /** RaceCarRunWayInfo user */
        user?: (Server2Client.IRaceCarUserInfo|null);

        /** RaceCarRunWayInfo index */
        index?: (number|null);

        /** RaceCarRunWayInfo updateTime */
        updateTime?: (number|null);
    }

    /** Represents a RaceCarRunWayInfo. */
    class RaceCarRunWayInfo implements IRaceCarRunWayInfo {

        /**
         * Constructs a new RaceCarRunWayInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRaceCarRunWayInfo);

        /** RaceCarRunWayInfo user. */
        public user?: (Server2Client.IRaceCarUserInfo|null);

        /** RaceCarRunWayInfo index. */
        public index: number;

        /** RaceCarRunWayInfo updateTime. */
        public updateTime: number;

        /**
         * Decodes a RaceCarRunWayInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RaceCarRunWayInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RaceCarRunWayInfo;
    }

    /** Properties of a RaceCarUserInfo. */
    interface IRaceCarUserInfo {

        /** RaceCarUserInfo userId */
        userId?: (string|null);

        /** RaceCarUserInfo friendId */
        friendId?: (string|null);

        /** RaceCarUserInfo name */
        name?: (string|null);

        /** RaceCarUserInfo avatar */
        avatar?: (string|null);

        /** RaceCarUserInfo adCode */
        adCode?: (string|null);

        /** RaceCarUserInfo skin */
        skin?: (number|null);

        /** RaceCarUserInfo areaId */
        areaId?: (number|null);

        /** RaceCarUserInfo score */
        score?: (number|null);
    }

    /** Represents a RaceCarUserInfo. */
    class RaceCarUserInfo implements IRaceCarUserInfo {

        /**
         * Constructs a new RaceCarUserInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRaceCarUserInfo);

        /** RaceCarUserInfo userId. */
        public userId: string;

        /** RaceCarUserInfo friendId. */
        public friendId: string;

        /** RaceCarUserInfo name. */
        public name: string;

        /** RaceCarUserInfo avatar. */
        public avatar: string;

        /** RaceCarUserInfo adCode. */
        public adCode: string;

        /** RaceCarUserInfo skin. */
        public skin: number;

        /** RaceCarUserInfo areaId. */
        public areaId: number;

        /** RaceCarUserInfo score. */
        public score: number;

        /**
         * Decodes a RaceCarUserInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RaceCarUserInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RaceCarUserInfo;
    }

    /** Properties of a LS2C_GetRaceCarRoomInfoAck. */
    interface ILS2C_GetRaceCarRoomInfoAck {

        /** LS2C_GetRaceCarRoomInfoAck code */
        code?: (Server2Client.LS2C_GetRaceCarRoomInfoAck.AckCode|null);

        /** LS2C_GetRaceCarRoomInfoAck runWays */
        runWays?: (Server2Client.IRaceCarRunWayInfo[]|null);

        /** LS2C_GetRaceCarRoomInfoAck claimedList */
        claimedList?: (number[]|null);

        /** LS2C_GetRaceCarRoomInfoAck gasoline */
        gasoline?: (number|null);

        /** LS2C_GetRaceCarRoomInfoAck maxGasoline */
        maxGasoline?: (number|null);

        /** LS2C_GetRaceCarRoomInfoAck isSettlement */
        isSettlement?: (boolean|null);
    }

    /** Represents a LS2C_GetRaceCarRoomInfoAck. */
    class LS2C_GetRaceCarRoomInfoAck implements ILS2C_GetRaceCarRoomInfoAck {

        /**
         * Constructs a new LS2C_GetRaceCarRoomInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetRaceCarRoomInfoAck);

        /** LS2C_GetRaceCarRoomInfoAck code. */
        public code: Server2Client.LS2C_GetRaceCarRoomInfoAck.AckCode;

        /** LS2C_GetRaceCarRoomInfoAck runWays. */
        public runWays: Server2Client.IRaceCarRunWayInfo[];

        /** LS2C_GetRaceCarRoomInfoAck claimedList. */
        public claimedList: number[];

        /** LS2C_GetRaceCarRoomInfoAck gasoline. */
        public gasoline: number;

        /** LS2C_GetRaceCarRoomInfoAck maxGasoline. */
        public maxGasoline: number;

        /** LS2C_GetRaceCarRoomInfoAck isSettlement. */
        public isSettlement: boolean;

        /**
         * Decodes a LS2C_GetRaceCarRoomInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetRaceCarRoomInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetRaceCarRoomInfoAck;
    }

    namespace LS2C_GetRaceCarRoomInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoRoom = 2
        }
    }

    /** ERaceCarMissionType enum. */
    enum ERaceCarMissionType {
        ERaceCarInvalid = 0,
        ERaceCarDefaultGame = 1,
        ERaceCarWorldGame = 2,
        ERaceCarMoveBlock = 3,
        ERaceCarMahjong = 4,
        ERaceCarEatGrass = 5,
        ERaceCarStackCard = 6
    }

    /** Properties of a RaceCarMission. */
    interface IRaceCarMission {

        /** RaceCarMission missionId */
        missionId?: (number|null);

        /** RaceCarMission progress */
        progress?: (number|null);

        /** RaceCarMission currGasoline */
        currGasoline?: (number|null);

        /** RaceCarMission maxGasoline */
        maxGasoline?: (number|null);
    }

    /** Represents a RaceCarMission. */
    class RaceCarMission implements IRaceCarMission {

        /**
         * Constructs a new RaceCarMission.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IRaceCarMission);

        /** RaceCarMission missionId. */
        public missionId: number;

        /** RaceCarMission progress. */
        public progress: number;

        /** RaceCarMission currGasoline. */
        public currGasoline: number;

        /** RaceCarMission maxGasoline. */
        public maxGasoline: number;

        /**
         * Decodes a RaceCarMission message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RaceCarMission
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.RaceCarMission;
    }

    /** Properties of a LS2C_GetRaceCarMissionInfoAck. */
    interface ILS2C_GetRaceCarMissionInfoAck {

        /** LS2C_GetRaceCarMissionInfoAck code */
        code?: (Server2Client.LS2C_GetRaceCarMissionInfoAck.AckCode|null);

        /** LS2C_GetRaceCarMissionInfoAck missions */
        missions?: (Server2Client.IRaceCarMission[]|null);
    }

    /** Represents a LS2C_GetRaceCarMissionInfoAck. */
    class LS2C_GetRaceCarMissionInfoAck implements ILS2C_GetRaceCarMissionInfoAck {

        /**
         * Constructs a new LS2C_GetRaceCarMissionInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetRaceCarMissionInfoAck);

        /** LS2C_GetRaceCarMissionInfoAck code. */
        public code: Server2Client.LS2C_GetRaceCarMissionInfoAck.AckCode;

        /** LS2C_GetRaceCarMissionInfoAck missions. */
        public missions: Server2Client.IRaceCarMission[];

        /**
         * Decodes a LS2C_GetRaceCarMissionInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetRaceCarMissionInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetRaceCarMissionInfoAck;
    }

    namespace LS2C_GetRaceCarMissionInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_ClaimRaceCarMissionRewardAck. */
    interface ILS2C_ClaimRaceCarMissionRewardAck {

        /** LS2C_ClaimRaceCarMissionRewardAck code */
        code?: (Server2Client.LS2C_ClaimRaceCarMissionRewardAck.AckCode|null);

        /** LS2C_ClaimRaceCarMissionRewardAck missionId */
        missionId?: (number|null);

        /** LS2C_ClaimRaceCarMissionRewardAck rewardCount */
        rewardCount?: (number|null);
    }

    /** Represents a LS2C_ClaimRaceCarMissionRewardAck. */
    class LS2C_ClaimRaceCarMissionRewardAck implements ILS2C_ClaimRaceCarMissionRewardAck {

        /**
         * Constructs a new LS2C_ClaimRaceCarMissionRewardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ClaimRaceCarMissionRewardAck);

        /** LS2C_ClaimRaceCarMissionRewardAck code. */
        public code: Server2Client.LS2C_ClaimRaceCarMissionRewardAck.AckCode;

        /** LS2C_ClaimRaceCarMissionRewardAck missionId. */
        public missionId: number;

        /** LS2C_ClaimRaceCarMissionRewardAck rewardCount. */
        public rewardCount: number;

        /**
         * Decodes a LS2C_ClaimRaceCarMissionRewardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ClaimRaceCarMissionRewardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ClaimRaceCarMissionRewardAck;
    }

    namespace LS2C_ClaimRaceCarMissionRewardAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a SS2C_SubmitRedeemCodeAck. */
    interface ISS2C_SubmitRedeemCodeAck {

        /** SS2C_SubmitRedeemCodeAck code */
        code?: (Server2Client.SS2C_SubmitRedeemCodeAck.AckCode|null);

        /** SS2C_SubmitRedeemCodeAck items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_SubmitRedeemCodeAck. */
    class SS2C_SubmitRedeemCodeAck implements ISS2C_SubmitRedeemCodeAck {

        /**
         * Constructs a new SS2C_SubmitRedeemCodeAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_SubmitRedeemCodeAck);

        /** SS2C_SubmitRedeemCodeAck code. */
        public code: Server2Client.SS2C_SubmitRedeemCodeAck.AckCode;

        /** SS2C_SubmitRedeemCodeAck items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_SubmitRedeemCodeAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_SubmitRedeemCodeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_SubmitRedeemCodeAck;
    }

    namespace SS2C_SubmitRedeemCodeAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            RedeemCodeNotInService = 2,
            CodeInvalid = 3,
            CodeUsed = 4,
            CodeExpired = 5,
            CodeNotStart = 6,
            OrleansError = 7,
            WaitAMoment = 8,
            ChannelError = 9,
            GameError = 10,
            UserUseLimit = 11
        }
    }

    /** Properties of a LS2C_GetSeasonAwardInfo_Ack. */
    interface ILS2C_GetSeasonAwardInfo_Ack {

        /** LS2C_GetSeasonAwardInfo_Ack code */
        code?: (Server2Client.LS2C_GetSeasonAwardInfo_Ack.AckCode|null);

        /** LS2C_GetSeasonAwardInfo_Ack radishTotalNum */
        radishTotalNum?: (number|null);

        /** LS2C_GetSeasonAwardInfo_Ack stageAwardList */
        stageAwardList?: (Server2Client.IStageAwardInfo[]|null);

        /** LS2C_GetSeasonAwardInfo_Ack items */
        items?: (string|null);
    }

    /** Represents a LS2C_GetSeasonAwardInfo_Ack. */
    class LS2C_GetSeasonAwardInfo_Ack implements ILS2C_GetSeasonAwardInfo_Ack {

        /**
         * Constructs a new LS2C_GetSeasonAwardInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetSeasonAwardInfo_Ack);

        /** LS2C_GetSeasonAwardInfo_Ack code. */
        public code: Server2Client.LS2C_GetSeasonAwardInfo_Ack.AckCode;

        /** LS2C_GetSeasonAwardInfo_Ack radishTotalNum. */
        public radishTotalNum: number;

        /** LS2C_GetSeasonAwardInfo_Ack stageAwardList. */
        public stageAwardList: Server2Client.IStageAwardInfo[];

        /** LS2C_GetSeasonAwardInfo_Ack items. */
        public items: string;

        /**
         * Decodes a LS2C_GetSeasonAwardInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetSeasonAwardInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetSeasonAwardInfo_Ack;
    }

    namespace LS2C_GetSeasonAwardInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a StageAwardInfo. */
    interface IStageAwardInfo {

        /** StageAwardInfo stage */
        stage?: (number|null);

        /** StageAwardInfo itemId */
        itemId?: (number|null);

        /** StageAwardInfo count */
        count?: (number|null);

        /** StageAwardInfo isReceived */
        isReceived?: (boolean|null);

        /** StageAwardInfo dropId */
        dropId?: (number|null);
    }

    /** Represents a StageAwardInfo. */
    class StageAwardInfo implements IStageAwardInfo {

        /**
         * Constructs a new StageAwardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IStageAwardInfo);

        /** StageAwardInfo stage. */
        public stage: number;

        /** StageAwardInfo itemId. */
        public itemId: number;

        /** StageAwardInfo count. */
        public count: number;

        /** StageAwardInfo isReceived. */
        public isReceived: boolean;

        /** StageAwardInfo dropId. */
        public dropId: number;

        /**
         * Decodes a StageAwardInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns StageAwardInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.StageAwardInfo;
    }

    /** Properties of a LS2C_UpdateRadishNum_Ack. */
    interface ILS2C_UpdateRadishNum_Ack {

        /** LS2C_UpdateRadishNum_Ack code */
        code?: (Server2Client.LS2C_UpdateRadishNum_Ack.AckCode|null);

        /** LS2C_UpdateRadishNum_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_UpdateRadishNum_Ack. */
    class LS2C_UpdateRadishNum_Ack implements ILS2C_UpdateRadishNum_Ack {

        /**
         * Constructs a new LS2C_UpdateRadishNum_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UpdateRadishNum_Ack);

        /** LS2C_UpdateRadishNum_Ack code. */
        public code: Server2Client.LS2C_UpdateRadishNum_Ack.AckCode;

        /** LS2C_UpdateRadishNum_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_UpdateRadishNum_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UpdateRadishNum_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UpdateRadishNum_Ack;
    }

    namespace LS2C_UpdateRadishNum_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a SS2C_GetSeedAck. */
    interface ISS2C_GetSeedAck {

        /** SS2C_GetSeedAck code */
        code?: (Server2Client.SS2C_GetSeedAck.AckCode|null);

        /** SS2C_GetSeedAck mapSeed */
        mapSeed?: (number[]|null);

        /** SS2C_GetSeedAck mapSeed2 */
        mapSeed2?: (string|null);
    }

    /** Represents a SS2C_GetSeedAck. */
    class SS2C_GetSeedAck implements ISS2C_GetSeedAck {

        /**
         * Constructs a new SS2C_GetSeedAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetSeedAck);

        /** SS2C_GetSeedAck code. */
        public code: Server2Client.SS2C_GetSeedAck.AckCode;

        /** SS2C_GetSeedAck mapSeed. */
        public mapSeed: number[];

        /** SS2C_GetSeedAck mapSeed2. */
        public mapSeed2: string;

        /**
         * Decodes a SS2C_GetSeedAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetSeedAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetSeedAck;
    }

    namespace SS2C_GetSeedAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetCardModuleInfoAck. */
    interface ILS2C_GetCardModuleInfoAck {

        /** LS2C_GetCardModuleInfoAck code */
        code?: (Server2Client.LS2C_GetCardModuleInfoAck.AckCode|null);

        /** LS2C_GetCardModuleInfoAck cardList */
        cardList?: (Server2Client.LS2C_GetCardModuleInfoAck.ICardData[]|null);

        /** LS2C_GetCardModuleInfoAck exchangedCardBagList */
        exchangedCardBagList?: (number[]|null);

        /** LS2C_GetCardModuleInfoAck receivedCount */
        receivedCount?: (number|null);

        /** LS2C_GetCardModuleInfoAck sentCount */
        sentCount?: (number|null);

        /** LS2C_GetCardModuleInfoAck config */
        config?: (Server2Client.LS2C_GetCardModuleInfoAck.IConfig|null);

        /** LS2C_GetCardModuleInfoAck currentCardBagId */
        currentCardBagId?: (number|null);

        /** LS2C_GetCardModuleInfoAck currentCardBagIds */
        currentCardBagIds?: (number[]|null);

        /** LS2C_GetCardModuleInfoAck lastCardBagIds */
        lastCardBagIds?: (number[]|null);

        /** LS2C_GetCardModuleInfoAck currentAllCollectRewardSkinId */
        currentAllCollectRewardSkinId?: (number|null);

        /** LS2C_GetCardModuleInfoAck moveBlockStatus */
        moveBlockStatus?: (number|null);

        /** LS2C_GetCardModuleInfoAck stackCardStatus */
        stackCardStatus?: (number|null);

        /** LS2C_GetCardModuleInfoAck worldGameStatus */
        worldGameStatus?: (number|null);
    }

    /** Represents a LS2C_GetCardModuleInfoAck. */
    class LS2C_GetCardModuleInfoAck implements ILS2C_GetCardModuleInfoAck {

        /**
         * Constructs a new LS2C_GetCardModuleInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetCardModuleInfoAck);

        /** LS2C_GetCardModuleInfoAck code. */
        public code: Server2Client.LS2C_GetCardModuleInfoAck.AckCode;

        /** LS2C_GetCardModuleInfoAck cardList. */
        public cardList: Server2Client.LS2C_GetCardModuleInfoAck.ICardData[];

        /** LS2C_GetCardModuleInfoAck exchangedCardBagList. */
        public exchangedCardBagList: number[];

        /** LS2C_GetCardModuleInfoAck receivedCount. */
        public receivedCount: number;

        /** LS2C_GetCardModuleInfoAck sentCount. */
        public sentCount: number;

        /** LS2C_GetCardModuleInfoAck config. */
        public config?: (Server2Client.LS2C_GetCardModuleInfoAck.IConfig|null);

        /** LS2C_GetCardModuleInfoAck currentCardBagId. */
        public currentCardBagId: number;

        /** LS2C_GetCardModuleInfoAck currentCardBagIds. */
        public currentCardBagIds: number[];

        /** LS2C_GetCardModuleInfoAck lastCardBagIds. */
        public lastCardBagIds: number[];

        /** LS2C_GetCardModuleInfoAck currentAllCollectRewardSkinId. */
        public currentAllCollectRewardSkinId: number;

        /** LS2C_GetCardModuleInfoAck moveBlockStatus. */
        public moveBlockStatus: number;

        /** LS2C_GetCardModuleInfoAck stackCardStatus. */
        public stackCardStatus: number;

        /** LS2C_GetCardModuleInfoAck worldGameStatus. */
        public worldGameStatus: number;

        /**
         * Decodes a LS2C_GetCardModuleInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetCardModuleInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardModuleInfoAck;
    }

    namespace LS2C_GetCardModuleInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a CardData. */
        interface ICardData {

            /** CardData cardId */
            cardId?: (number|null);
        }

        /** Represents a CardData. */
        class CardData implements ICardData {

            /**
             * Constructs a new CardData.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetCardModuleInfoAck.ICardData);

            /** CardData cardId. */
            public cardId: number;

            /**
             * Decodes a CardData message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns CardData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardModuleInfoAck.CardData;
        }

        /** Properties of a Config. */
        interface IConfig {

            /** Config maxReceiveCount */
            maxReceiveCount?: (number|null);

            /** Config maxSendCount */
            maxSendCount?: (number|null);
        }

        /** Represents a Config. */
        class Config implements IConfig {

            /**
             * Constructs a new Config.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetCardModuleInfoAck.IConfig);

            /** Config maxReceiveCount. */
            public maxReceiveCount: number;

            /** Config maxSendCount. */
            public maxSendCount: number;

            /**
             * Decodes a Config message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns Config
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardModuleInfoAck.Config;
        }
    }

    /** Properties of a LS2C_SendCardAck. */
    interface ILS2C_SendCardAck {

        /** LS2C_SendCardAck code */
        code?: (Server2Client.LS2C_SendCardAck.AckCode|null);
    }

    /** Represents a LS2C_SendCardAck. */
    class LS2C_SendCardAck implements ILS2C_SendCardAck {

        /**
         * Constructs a new LS2C_SendCardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SendCardAck);

        /** LS2C_SendCardAck code. */
        public code: Server2Client.LS2C_SendCardAck.AckCode;

        /**
         * Decodes a LS2C_SendCardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SendCardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SendCardAck;
    }

    namespace LS2C_SendCardAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessCard = 2,
            TargetLimit = 3,
            SendCountLimit = 4,
            NoActivity = 5
        }
    }

    /** Properties of a LitePlayerInfo. */
    interface ILitePlayerInfo {

        /** LitePlayerInfo fid */
        fid?: (string|null);

        /** LitePlayerInfo nickname */
        nickname?: (string|null);

        /** LitePlayerInfo avatar */
        avatar?: (string|null);

        /** LitePlayerInfo adCode */
        adCode?: (string|null);

        /** LitePlayerInfo skin */
        skin?: (number|null);
    }

    /** Represents a LitePlayerInfo. */
    class LitePlayerInfo implements ILitePlayerInfo {

        /**
         * Constructs a new LitePlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILitePlayerInfo);

        /** LitePlayerInfo fid. */
        public fid: string;

        /** LitePlayerInfo nickname. */
        public nickname: string;

        /** LitePlayerInfo avatar. */
        public avatar: string;

        /** LitePlayerInfo adCode. */
        public adCode: string;

        /** LitePlayerInfo skin. */
        public skin: number;

        /**
         * Decodes a LitePlayerInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LitePlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LitePlayerInfo;
    }

    /** Properties of a LS2C_GetCardGiftListAck. */
    interface ILS2C_GetCardGiftListAck {

        /** LS2C_GetCardGiftListAck code */
        code?: (Server2Client.LS2C_GetCardGiftListAck.AckCode|null);

        /** LS2C_GetCardGiftListAck giftList */
        giftList?: (Server2Client.LS2C_GetCardGiftListAck.IGiftData[]|null);
    }

    /** Represents a LS2C_GetCardGiftListAck. */
    class LS2C_GetCardGiftListAck implements ILS2C_GetCardGiftListAck {

        /**
         * Constructs a new LS2C_GetCardGiftListAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetCardGiftListAck);

        /** LS2C_GetCardGiftListAck code. */
        public code: Server2Client.LS2C_GetCardGiftListAck.AckCode;

        /** LS2C_GetCardGiftListAck giftList. */
        public giftList: Server2Client.LS2C_GetCardGiftListAck.IGiftData[];

        /**
         * Decodes a LS2C_GetCardGiftListAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetCardGiftListAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardGiftListAck;
    }

    namespace LS2C_GetCardGiftListAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a GiftData. */
        interface IGiftData {

            /** GiftData giftId */
            giftId?: (string|null);

            /** GiftData cardId */
            cardId?: (number|null);

            /** GiftData isReceived */
            isReceived?: (boolean|null);

            /** GiftData playerInfo */
            playerInfo?: (Server2Client.ILitePlayerInfo|null);
        }

        /** Represents a GiftData. */
        class GiftData implements IGiftData {

            /**
             * Constructs a new GiftData.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetCardGiftListAck.IGiftData);

            /** GiftData giftId. */
            public giftId: string;

            /** GiftData cardId. */
            public cardId: number;

            /** GiftData isReceived. */
            public isReceived: boolean;

            /** GiftData playerInfo. */
            public playerInfo?: (Server2Client.ILitePlayerInfo|null);

            /**
             * Decodes a GiftData message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns GiftData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardGiftListAck.GiftData;
        }
    }

    /** Properties of a LS2C_ReceiveCardAck. */
    interface ILS2C_ReceiveCardAck {

        /** LS2C_ReceiveCardAck code */
        code?: (Server2Client.LS2C_ReceiveCardAck.AckCode|null);

        /** LS2C_ReceiveCardAck giftId */
        giftId?: (string|null);
    }

    /** Represents a LS2C_ReceiveCardAck. */
    class LS2C_ReceiveCardAck implements ILS2C_ReceiveCardAck {

        /**
         * Constructs a new LS2C_ReceiveCardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ReceiveCardAck);

        /** LS2C_ReceiveCardAck code. */
        public code: Server2Client.LS2C_ReceiveCardAck.AckCode;

        /** LS2C_ReceiveCardAck giftId. */
        public giftId: string;

        /**
         * Decodes a LS2C_ReceiveCardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ReceiveCardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ReceiveCardAck;
    }

    namespace LS2C_ReceiveCardAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyReceived = 2,
            ReceiveCountLimit = 3,
            NoActivity = 4,
            NoData = 5
        }
    }

    /** Properties of a LS2C_ExchangeRewardByCardBagIdAck. */
    interface ILS2C_ExchangeRewardByCardBagIdAck {

        /** LS2C_ExchangeRewardByCardBagIdAck code */
        code?: (Server2Client.LS2C_ExchangeRewardByCardBagIdAck.AckCode|null);

        /** LS2C_ExchangeRewardByCardBagIdAck items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_ExchangeRewardByCardBagIdAck. */
    class LS2C_ExchangeRewardByCardBagIdAck implements ILS2C_ExchangeRewardByCardBagIdAck {

        /**
         * Constructs a new LS2C_ExchangeRewardByCardBagIdAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ExchangeRewardByCardBagIdAck);

        /** LS2C_ExchangeRewardByCardBagIdAck code. */
        public code: Server2Client.LS2C_ExchangeRewardByCardBagIdAck.AckCode;

        /** LS2C_ExchangeRewardByCardBagIdAck items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_ExchangeRewardByCardBagIdAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ExchangeRewardByCardBagIdAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ExchangeRewardByCardBagIdAck;
    }

    namespace LS2C_ExchangeRewardByCardBagIdAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyExchanged = 2,
            CardNotFull = 3
        }
    }

    /** Properties of a LS2C_GetReferralAward_Ack. */
    interface ILS2C_GetReferralAward_Ack {

        /** LS2C_GetReferralAward_Ack code */
        code?: (Server2Client.LS2C_GetReferralAward_Ack.AckCode|null);

        /** LS2C_GetReferralAward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetReferralAward_Ack. */
    class LS2C_GetReferralAward_Ack implements ILS2C_GetReferralAward_Ack {

        /**
         * Constructs a new LS2C_GetReferralAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetReferralAward_Ack);

        /** LS2C_GetReferralAward_Ack code. */
        public code: Server2Client.LS2C_GetReferralAward_Ack.AckCode;

        /** LS2C_GetReferralAward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetReferralAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetReferralAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetReferralAward_Ack;
    }

    namespace LS2C_GetReferralAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Expire = 2,
            Repeated = 3,
            NoData = 4
        }
    }

    /** Properties of a LS2C_ShareRequestForCard_Ack. */
    interface ILS2C_ShareRequestForCard_Ack {

        /** LS2C_ShareRequestForCard_Ack code */
        code?: (Server2Client.LS2C_ShareRequestForCard_Ack.AckCode|null);

        /** LS2C_ShareRequestForCard_Ack shareLinkUuid */
        shareLinkUuid?: (string|null);
    }

    /** Represents a LS2C_ShareRequestForCard_Ack. */
    class LS2C_ShareRequestForCard_Ack implements ILS2C_ShareRequestForCard_Ack {

        /**
         * Constructs a new LS2C_ShareRequestForCard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ShareRequestForCard_Ack);

        /** LS2C_ShareRequestForCard_Ack code. */
        public code: Server2Client.LS2C_ShareRequestForCard_Ack.AckCode;

        /** LS2C_ShareRequestForCard_Ack shareLinkUuid. */
        public shareLinkUuid: string;

        /**
         * Decodes a LS2C_ShareRequestForCard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ShareRequestForCard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ShareRequestForCard_Ack;
    }

    namespace LS2C_ShareRequestForCard_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            InvalidCard = 3,
            ShareCountLimit = 4
        }
    }

    /** Properties of a LS2C_ShareToSendCard_Ack. */
    interface ILS2C_ShareToSendCard_Ack {

        /** LS2C_ShareToSendCard_Ack code */
        code?: (Server2Client.LS2C_ShareToSendCard_Ack.AckCode|null);

        /** LS2C_ShareToSendCard_Ack recipientInfo */
        recipientInfo?: (Server2Client.ILitePlayerInfo|null);
    }

    /** Represents a LS2C_ShareToSendCard_Ack. */
    class LS2C_ShareToSendCard_Ack implements ILS2C_ShareToSendCard_Ack {

        /**
         * Constructs a new LS2C_ShareToSendCard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ShareToSendCard_Ack);

        /** LS2C_ShareToSendCard_Ack code. */
        public code: Server2Client.LS2C_ShareToSendCard_Ack.AckCode;

        /** LS2C_ShareToSendCard_Ack recipientInfo. */
        public recipientInfo?: (Server2Client.ILitePlayerInfo|null);

        /**
         * Decodes a LS2C_ShareToSendCard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ShareToSendCard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ShareToSendCard_Ack;
    }

    namespace LS2C_ShareToSendCard_Ack {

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

    /** Properties of a PlanetMemberInfo. */
    interface IPlanetMemberInfo {

        /** PlanetMemberInfo uid */
        uid?: (string|null);

        /** PlanetMemberInfo name */
        name?: (string|null);

        /** PlanetMemberInfo avatar */
        avatar?: (string|null);

        /** PlanetMemberInfo skin */
        skin?: (number|null);

        /** PlanetMemberInfo adCode */
        adCode?: (string|null);
    }

    /** Represents a PlanetMemberInfo. */
    class PlanetMemberInfo implements IPlanetMemberInfo {

        /**
         * Constructs a new PlanetMemberInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPlanetMemberInfo);

        /** PlanetMemberInfo uid. */
        public uid: string;

        /** PlanetMemberInfo name. */
        public name: string;

        /** PlanetMemberInfo avatar. */
        public avatar: string;

        /** PlanetMemberInfo skin. */
        public skin: number;

        /** PlanetMemberInfo adCode. */
        public adCode: string;

        /**
         * Decodes a PlanetMemberInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetMemberInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PlanetMemberInfo;
    }

    /** Properties of a PlanetLiteInfo. */
    interface IPlanetLiteInfo {

        /** PlanetLiteInfo planetId */
        planetId?: (string|null);

        /** PlanetLiteInfo level */
        level?: (number|null);

        /** PlanetLiteInfo exp */
        exp?: (number|null);

        /** PlanetLiteInfo name */
        name?: (string|null);

        /** PlanetLiteInfo joinLimit */
        joinLimit?: (number|null);

        /** PlanetLiteInfo skinLimitType */
        skinLimitType?: (number|null);

        /** PlanetLiteInfo members */
        members?: (Server2Client.IPlanetMemberInfo[]|null);
    }

    /** Represents a PlanetLiteInfo. */
    class PlanetLiteInfo implements IPlanetLiteInfo {

        /**
         * Constructs a new PlanetLiteInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPlanetLiteInfo);

        /** PlanetLiteInfo planetId. */
        public planetId: string;

        /** PlanetLiteInfo level. */
        public level: number;

        /** PlanetLiteInfo exp. */
        public exp: number;

        /** PlanetLiteInfo name. */
        public name: string;

        /** PlanetLiteInfo joinLimit. */
        public joinLimit: number;

        /** PlanetLiteInfo skinLimitType. */
        public skinLimitType: number;

        /** PlanetLiteInfo members. */
        public members: Server2Client.IPlanetMemberInfo[];

        /**
         * Decodes a PlanetLiteInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlanetLiteInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PlanetLiteInfo;
    }

    /** Properties of a PS2C_DragonBoatFurnitureVoucher_Ack. */
    interface IPS2C_DragonBoatFurnitureVoucher_Ack {

        /** PS2C_DragonBoatFurnitureVoucher_Ack code */
        code?: (Server2Client.PS2C_DragonBoatFurnitureVoucher_Ack.AckCode|null);

        /** PS2C_DragonBoatFurnitureVoucher_Ack num */
        num?: (number|null);

        /** PS2C_DragonBoatFurnitureVoucher_Ack needNum */
        needNum?: (number|null);

        /** PS2C_DragonBoatFurnitureVoucher_Ack furnitureId */
        furnitureId?: (number|null);

        /** PS2C_DragonBoatFurnitureVoucher_Ack planetInfo */
        planetInfo?: (Server2Client.IPlanetLiteInfo|null);
    }

    /** Represents a PS2C_DragonBoatFurnitureVoucher_Ack. */
    class PS2C_DragonBoatFurnitureVoucher_Ack implements IPS2C_DragonBoatFurnitureVoucher_Ack {

        /**
         * Constructs a new PS2C_DragonBoatFurnitureVoucher_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_DragonBoatFurnitureVoucher_Ack);

        /** PS2C_DragonBoatFurnitureVoucher_Ack code. */
        public code: Server2Client.PS2C_DragonBoatFurnitureVoucher_Ack.AckCode;

        /** PS2C_DragonBoatFurnitureVoucher_Ack num. */
        public num: number;

        /** PS2C_DragonBoatFurnitureVoucher_Ack needNum. */
        public needNum: number;

        /** PS2C_DragonBoatFurnitureVoucher_Ack furnitureId. */
        public furnitureId: number;

        /** PS2C_DragonBoatFurnitureVoucher_Ack planetInfo. */
        public planetInfo?: (Server2Client.IPlanetLiteInfo|null);

        /**
         * Decodes a PS2C_DragonBoatFurnitureVoucher_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_DragonBoatFurnitureVoucher_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_DragonBoatFurnitureVoucher_Ack;
    }

    namespace PS2C_DragonBoatFurnitureVoucher_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoPlanet = 2
        }
    }

    /** Properties of a PS2C_AskStartGame_Ack. */
    interface IPS2C_AskStartGame_Ack {

        /** PS2C_AskStartGame_Ack code */
        code?: (Server2Client.PS2C_AskStartGame_Ack.AckCode|null);

        /** PS2C_AskStartGame_Ack encrypt */
        encrypt?: (boolean|null);

        /** PS2C_AskStartGame_Ack coinCount */
        coinCount?: (number|null);
    }

    /** Represents a PS2C_AskStartGame_Ack. */
    class PS2C_AskStartGame_Ack implements IPS2C_AskStartGame_Ack {

        /**
         * Constructs a new PS2C_AskStartGame_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_AskStartGame_Ack);

        /** PS2C_AskStartGame_Ack code. */
        public code: Server2Client.PS2C_AskStartGame_Ack.AckCode;

        /** PS2C_AskStartGame_Ack encrypt. */
        public encrypt: boolean;

        /** PS2C_AskStartGame_Ack coinCount. */
        public coinCount: number;

        /**
         * Decodes a PS2C_AskStartGame_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_AskStartGame_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_AskStartGame_Ack;
    }

    namespace PS2C_AskStartGame_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessEnergy = 2,
            TodayCompleted = 3,
            GameTypeNotOpen = 4,
            Updating = 5,
            NeedSettle = 6,
            WaitSettle = 7,
            FreeActivity = 8
        }
    }

    /** Properties of a PS2C_AskEndGame_Ack. */
    interface IPS2C_AskEndGame_Ack {

        /** PS2C_AskEndGame_Ack Code */
        Code?: (Server2Client.PS2C_AskEndGame_Ack.AckCode|null);

        /** PS2C_AskEndGame_Ack items */
        items?: (Server2Client.IItemInfo[]|null);

        /** PS2C_AskEndGame_Ack todayIsPassed */
        todayIsPassed?: (boolean|null);
    }

    /** Represents a PS2C_AskEndGame_Ack. */
    class PS2C_AskEndGame_Ack implements IPS2C_AskEndGame_Ack {

        /**
         * Constructs a new PS2C_AskEndGame_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_AskEndGame_Ack);

        /** PS2C_AskEndGame_Ack Code. */
        public Code: Server2Client.PS2C_AskEndGame_Ack.AckCode;

        /** PS2C_AskEndGame_Ack items. */
        public items: Server2Client.IItemInfo[];

        /** PS2C_AskEndGame_Ack todayIsPassed. */
        public todayIsPassed: boolean;

        /**
         * Decodes a PS2C_AskEndGame_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_AskEndGame_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_AskEndGame_Ack;
    }

    namespace PS2C_AskEndGame_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotPay = 2,
            TodayCompleted = 3
        }
    }

    /** Properties of a PS2C_GetStackCardGameInfo_Ack. */
    interface IPS2C_GetStackCardGameInfo_Ack {

        /** PS2C_GetStackCardGameInfo_Ack Code */
        Code?: (Server2Client.PS2C_GetStackCardGameInfo_Ack.AckCode|null);

        /** PS2C_GetStackCardGameInfo_Ack todayIsPassed */
        todayIsPassed?: (boolean|null);

        /** PS2C_GetStackCardGameInfo_Ack costCoin */
        costCoin?: (number|null);

        /** PS2C_GetStackCardGameInfo_Ack winCount */
        winCount?: (number|null);
    }

    /** Represents a PS2C_GetStackCardGameInfo_Ack. */
    class PS2C_GetStackCardGameInfo_Ack implements IPS2C_GetStackCardGameInfo_Ack {

        /**
         * Constructs a new PS2C_GetStackCardGameInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetStackCardGameInfo_Ack);

        /** PS2C_GetStackCardGameInfo_Ack Code. */
        public Code: Server2Client.PS2C_GetStackCardGameInfo_Ack.AckCode;

        /** PS2C_GetStackCardGameInfo_Ack todayIsPassed. */
        public todayIsPassed: boolean;

        /** PS2C_GetStackCardGameInfo_Ack costCoin. */
        public costCoin: number;

        /** PS2C_GetStackCardGameInfo_Ack winCount. */
        public winCount: number;

        /**
         * Decodes a PS2C_GetStackCardGameInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetStackCardGameInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetStackCardGameInfo_Ack;
    }

    namespace PS2C_GetStackCardGameInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            GameTypeNotOpen = 2
        }
    }

    /** Properties of a LS2C_GetAnniversaryFullServerAward_Ack. */
    interface ILS2C_GetAnniversaryFullServerAward_Ack {

        /** LS2C_GetAnniversaryFullServerAward_Ack Code */
        Code?: (Server2Client.LS2C_GetAnniversaryFullServerAward_Ack.AckCode|null);

        /** LS2C_GetAnniversaryFullServerAward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetAnniversaryFullServerAward_Ack. */
    class LS2C_GetAnniversaryFullServerAward_Ack implements ILS2C_GetAnniversaryFullServerAward_Ack {

        /**
         * Constructs a new LS2C_GetAnniversaryFullServerAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetAnniversaryFullServerAward_Ack);

        /** LS2C_GetAnniversaryFullServerAward_Ack Code. */
        public Code: Server2Client.LS2C_GetAnniversaryFullServerAward_Ack.AckCode;

        /** LS2C_GetAnniversaryFullServerAward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetAnniversaryFullServerAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetAnniversaryFullServerAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetAnniversaryFullServerAward_Ack;
    }

    namespace LS2C_GetAnniversaryFullServerAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            Repeated = 3,
            NotReach = 4
        }
    }

    /** Properties of a LS2C_GetAnniversaryContributeAward_Ack. */
    interface ILS2C_GetAnniversaryContributeAward_Ack {

        /** LS2C_GetAnniversaryContributeAward_Ack Code */
        Code?: (Server2Client.LS2C_GetAnniversaryContributeAward_Ack.AckCode|null);

        /** LS2C_GetAnniversaryContributeAward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetAnniversaryContributeAward_Ack. */
    class LS2C_GetAnniversaryContributeAward_Ack implements ILS2C_GetAnniversaryContributeAward_Ack {

        /**
         * Constructs a new LS2C_GetAnniversaryContributeAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetAnniversaryContributeAward_Ack);

        /** LS2C_GetAnniversaryContributeAward_Ack Code. */
        public Code: Server2Client.LS2C_GetAnniversaryContributeAward_Ack.AckCode;

        /** LS2C_GetAnniversaryContributeAward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetAnniversaryContributeAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetAnniversaryContributeAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetAnniversaryContributeAward_Ack;
    }

    namespace LS2C_GetAnniversaryContributeAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            Repeated = 3,
            NotReach = 4
        }
    }

    /** Properties of a LS2C_GetAnniversaryAwardConfigData_Ack. */
    interface ILS2C_GetAnniversaryAwardConfigData_Ack {

        /** LS2C_GetAnniversaryAwardConfigData_Ack Code */
        Code?: (Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.AckCode|null);

        /** LS2C_GetAnniversaryAwardConfigData_Ack fullServerAwards */
        fullServerAwards?: (Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.IAnniversaryAward[]|null);

        /** LS2C_GetAnniversaryAwardConfigData_Ack contributeAwards */
        contributeAwards?: (Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.IAnniversaryAward[]|null);
    }

    /** Represents a LS2C_GetAnniversaryAwardConfigData_Ack. */
    class LS2C_GetAnniversaryAwardConfigData_Ack implements ILS2C_GetAnniversaryAwardConfigData_Ack {

        /**
         * Constructs a new LS2C_GetAnniversaryAwardConfigData_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetAnniversaryAwardConfigData_Ack);

        /** LS2C_GetAnniversaryAwardConfigData_Ack Code. */
        public Code: Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.AckCode;

        /** LS2C_GetAnniversaryAwardConfigData_Ack fullServerAwards. */
        public fullServerAwards: Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.IAnniversaryAward[];

        /** LS2C_GetAnniversaryAwardConfigData_Ack contributeAwards. */
        public contributeAwards: Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.IAnniversaryAward[];

        /**
         * Decodes a LS2C_GetAnniversaryAwardConfigData_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetAnniversaryAwardConfigData_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack;
    }

    namespace LS2C_GetAnniversaryAwardConfigData_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }

        /** Properties of an AnniversaryAward. */
        interface IAnniversaryAward {

            /** AnniversaryAward rankLevel */
            rankLevel?: (number|null);

            /** AnniversaryAward nutNum */
            nutNum?: (number|null);

            /** AnniversaryAward icon */
            icon?: (number|null);
        }

        /** Represents an AnniversaryAward. */
        class AnniversaryAward implements IAnniversaryAward {

            /**
             * Constructs a new AnniversaryAward.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.IAnniversaryAward);

            /** AnniversaryAward rankLevel. */
            public rankLevel: number;

            /** AnniversaryAward nutNum. */
            public nutNum: number;

            /** AnniversaryAward icon. */
            public icon: number;

            /**
             * Decodes an AnniversaryAward message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns AnniversaryAward
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetAnniversaryAwardConfigData_Ack.AnniversaryAward;
        }
    }

    /** Properties of a LS2C_GetUserAnniversaryInfo_Ack. */
    interface ILS2C_GetUserAnniversaryInfo_Ack {

        /** LS2C_GetUserAnniversaryInfo_Ack Code */
        Code?: (Server2Client.LS2C_GetUserAnniversaryInfo_Ack.AckCode|null);

        /** LS2C_GetUserAnniversaryInfo_Ack contributeNutNum */
        contributeNutNum?: (number|null);

        /** LS2C_GetUserAnniversaryInfo_Ack contributeLevels */
        contributeLevels?: (number[]|null);

        /** LS2C_GetUserAnniversaryInfo_Ack fullServerLevels */
        fullServerLevels?: (number[]|null);
    }

    /** Represents a LS2C_GetUserAnniversaryInfo_Ack. */
    class LS2C_GetUserAnniversaryInfo_Ack implements ILS2C_GetUserAnniversaryInfo_Ack {

        /**
         * Constructs a new LS2C_GetUserAnniversaryInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetUserAnniversaryInfo_Ack);

        /** LS2C_GetUserAnniversaryInfo_Ack Code. */
        public Code: Server2Client.LS2C_GetUserAnniversaryInfo_Ack.AckCode;

        /** LS2C_GetUserAnniversaryInfo_Ack contributeNutNum. */
        public contributeNutNum: number;

        /** LS2C_GetUserAnniversaryInfo_Ack contributeLevels. */
        public contributeLevels: number[];

        /** LS2C_GetUserAnniversaryInfo_Ack fullServerLevels. */
        public fullServerLevels: number[];

        /**
         * Decodes a LS2C_GetUserAnniversaryInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetUserAnniversaryInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetUserAnniversaryInfo_Ack;
    }

    namespace LS2C_GetUserAnniversaryInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }
    }

    /** Properties of a LS2C_CelebrationNutSourceInfo_Ack. */
    interface ILS2C_CelebrationNutSourceInfo_Ack {

        /** LS2C_CelebrationNutSourceInfo_Ack code */
        code?: (Server2Client.LS2C_CelebrationNutSourceInfo_Ack.AckCode|null);

        /** LS2C_CelebrationNutSourceInfo_Ack tasks */
        tasks?: (Server2Client.LS2C_CelebrationNutSourceInfo_Ack.ICelebrationTask[]|null);
    }

    /** Represents a LS2C_CelebrationNutSourceInfo_Ack. */
    class LS2C_CelebrationNutSourceInfo_Ack implements ILS2C_CelebrationNutSourceInfo_Ack {

        /**
         * Constructs a new LS2C_CelebrationNutSourceInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CelebrationNutSourceInfo_Ack);

        /** LS2C_CelebrationNutSourceInfo_Ack code. */
        public code: Server2Client.LS2C_CelebrationNutSourceInfo_Ack.AckCode;

        /** LS2C_CelebrationNutSourceInfo_Ack tasks. */
        public tasks: Server2Client.LS2C_CelebrationNutSourceInfo_Ack.ICelebrationTask[];

        /**
         * Decodes a LS2C_CelebrationNutSourceInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CelebrationNutSourceInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CelebrationNutSourceInfo_Ack;
    }

    namespace LS2C_CelebrationNutSourceInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }

        /** Properties of a CelebrationTask. */
        interface ICelebrationTask {

            /** CelebrationTask id */
            id?: (Server2Client.LS2C_CelebrationNutSourceInfo_Ack.CelebrationTask.NutSource|null);

            /** CelebrationTask nutNum */
            nutNum?: (number|null);

            /** CelebrationTask maxNutNum */
            maxNutNum?: (number|null);
        }

        /** Represents a CelebrationTask. */
        class CelebrationTask implements ICelebrationTask {

            /**
             * Constructs a new CelebrationTask.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_CelebrationNutSourceInfo_Ack.ICelebrationTask);

            /** CelebrationTask id. */
            public id: Server2Client.LS2C_CelebrationNutSourceInfo_Ack.CelebrationTask.NutSource;

            /** CelebrationTask nutNum. */
            public nutNum: number;

            /** CelebrationTask maxNutNum. */
            public maxNutNum: number;

            /**
             * Decodes a CelebrationTask message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns CelebrationTask
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CelebrationNutSourceInfo_Ack.CelebrationTask;
        }

        namespace CelebrationTask {

            /** NutSource enum. */
            enum NutSource {
                MainChallenge = 0,
                World = 1,
                LoginPlanet = 2,
                PlanetMission = 3
            }
        }
    }

    /** Properties of a SS2C_FullServerNutTotalCount_Ack. */
    interface ISS2C_FullServerNutTotalCount_Ack {

        /** SS2C_FullServerNutTotalCount_Ack code */
        code?: (Server2Client.SS2C_FullServerNutTotalCount_Ack.AckCode|null);

        /** SS2C_FullServerNutTotalCount_Ack totalCount */
        totalCount?: (number|null);
    }

    /** Represents a SS2C_FullServerNutTotalCount_Ack. */
    class SS2C_FullServerNutTotalCount_Ack implements ISS2C_FullServerNutTotalCount_Ack {

        /**
         * Constructs a new SS2C_FullServerNutTotalCount_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_FullServerNutTotalCount_Ack);

        /** SS2C_FullServerNutTotalCount_Ack code. */
        public code: Server2Client.SS2C_FullServerNutTotalCount_Ack.AckCode;

        /** SS2C_FullServerNutTotalCount_Ack totalCount. */
        public totalCount: number;

        /**
         * Decodes a SS2C_FullServerNutTotalCount_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_FullServerNutTotalCount_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_FullServerNutTotalCount_Ack;
    }

    namespace SS2C_FullServerNutTotalCount_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_UnLockBlockPlan_Ack. */
    interface ILS2C_UnLockBlockPlan_Ack {

        /** LS2C_UnLockBlockPlan_Ack Code */
        Code?: (Server2Client.LS2C_UnLockBlockPlan_Ack.AckCode|null);
    }

    /** Represents a LS2C_UnLockBlockPlan_Ack. */
    class LS2C_UnLockBlockPlan_Ack implements ILS2C_UnLockBlockPlan_Ack {

        /**
         * Constructs a new LS2C_UnLockBlockPlan_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UnLockBlockPlan_Ack);

        /** LS2C_UnLockBlockPlan_Ack Code. */
        public Code: Server2Client.LS2C_UnLockBlockPlan_Ack.AckCode;

        /**
         * Decodes a LS2C_UnLockBlockPlan_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UnLockBlockPlan_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UnLockBlockPlan_Ack;
    }

    namespace LS2C_UnLockBlockPlan_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Limit = 2
        }
    }

    /** Properties of a LS2C_UseBlockPlan_Ack. */
    interface ILS2C_UseBlockPlan_Ack {

        /** LS2C_UseBlockPlan_Ack Code */
        Code?: (Server2Client.LS2C_UseBlockPlan_Ack.AckCode|null);
    }

    /** Represents a LS2C_UseBlockPlan_Ack. */
    class LS2C_UseBlockPlan_Ack implements ILS2C_UseBlockPlan_Ack {

        /**
         * Constructs a new LS2C_UseBlockPlan_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UseBlockPlan_Ack);

        /** LS2C_UseBlockPlan_Ack Code. */
        public Code: Server2Client.LS2C_UseBlockPlan_Ack.AckCode;

        /**
         * Decodes a LS2C_UseBlockPlan_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UseBlockPlan_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UseBlockPlan_Ack;
    }

    namespace LS2C_UseBlockPlan_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Limit = 2
        }
    }

    /** Properties of a LS2C_SaveBlockPlan_Ack. */
    interface ILS2C_SaveBlockPlan_Ack {

        /** LS2C_SaveBlockPlan_Ack Code */
        Code?: (Server2Client.LS2C_SaveBlockPlan_Ack.AckCode|null);
    }

    /** Represents a LS2C_SaveBlockPlan_Ack. */
    class LS2C_SaveBlockPlan_Ack implements ILS2C_SaveBlockPlan_Ack {

        /**
         * Constructs a new LS2C_SaveBlockPlan_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SaveBlockPlan_Ack);

        /** LS2C_SaveBlockPlan_Ack Code. */
        public Code: Server2Client.LS2C_SaveBlockPlan_Ack.AckCode;

        /**
         * Decodes a LS2C_SaveBlockPlan_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SaveBlockPlan_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SaveBlockPlan_Ack;
    }

    namespace LS2C_SaveBlockPlan_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Limit = 2
        }
    }

    /** Properties of a LS2C_GetBlockPlanList_Ack. */
    interface ILS2C_GetBlockPlanList_Ack {

        /** LS2C_GetBlockPlanList_Ack Code */
        Code?: (Server2Client.LS2C_GetBlockPlanList_Ack.AckCode|null);

        /** LS2C_GetBlockPlanList_Ack planList */
        planList?: (Server2Client.LS2C_GetBlockPlanList_Ack.IBlockPlanInfo[]|null);
    }

    /** Represents a LS2C_GetBlockPlanList_Ack. */
    class LS2C_GetBlockPlanList_Ack implements ILS2C_GetBlockPlanList_Ack {

        /**
         * Constructs a new LS2C_GetBlockPlanList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetBlockPlanList_Ack);

        /** LS2C_GetBlockPlanList_Ack Code. */
        public Code: Server2Client.LS2C_GetBlockPlanList_Ack.AckCode;

        /** LS2C_GetBlockPlanList_Ack planList. */
        public planList: Server2Client.LS2C_GetBlockPlanList_Ack.IBlockPlanInfo[];

        /**
         * Decodes a LS2C_GetBlockPlanList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetBlockPlanList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBlockPlanList_Ack;
    }

    namespace LS2C_GetBlockPlanList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a BlockPlanInfo. */
        interface IBlockPlanInfo {

            /** BlockPlanInfo blockIdList */
            blockIdList?: (number[]|null);
        }

        /** Represents a BlockPlanInfo. */
        class BlockPlanInfo implements IBlockPlanInfo {

            /**
             * Constructs a new BlockPlanInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetBlockPlanList_Ack.IBlockPlanInfo);

            /** BlockPlanInfo blockIdList. */
            public blockIdList: number[];

            /**
             * Decodes a BlockPlanInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns BlockPlanInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBlockPlanList_Ack.BlockPlanInfo;
        }
    }

    /** Properties of a LS2C_RemoveBlockPlan_Ack. */
    interface ILS2C_RemoveBlockPlan_Ack {

        /** LS2C_RemoveBlockPlan_Ack Code */
        Code?: (Server2Client.LS2C_RemoveBlockPlan_Ack.AckCode|null);
    }

    /** Represents a LS2C_RemoveBlockPlan_Ack. */
    class LS2C_RemoveBlockPlan_Ack implements ILS2C_RemoveBlockPlan_Ack {

        /**
         * Constructs a new LS2C_RemoveBlockPlan_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_RemoveBlockPlan_Ack);

        /** LS2C_RemoveBlockPlan_Ack Code. */
        public Code: Server2Client.LS2C_RemoveBlockPlan_Ack.AckCode;

        /**
         * Decodes a LS2C_RemoveBlockPlan_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_RemoveBlockPlan_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_RemoveBlockPlan_Ack;
    }

    namespace LS2C_RemoveBlockPlan_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Limit = 2
        }
    }

    /** Properties of a LS2C_GetJumpInfo_Ack. */
    interface ILS2C_GetJumpInfo_Ack {

        /** LS2C_GetJumpInfo_Ack code */
        code?: (Server2Client.LS2C_GetJumpInfo_Ack.AckCode|null);

        /** LS2C_GetJumpInfo_Ack missions */
        missions?: (Server2Client.LS2C_GetJumpInfo_Ack.IMissionInfo[]|null);

        /** LS2C_GetJumpInfo_Ack expireTime */
        expireTime?: (number|null);
    }

    /** Represents a LS2C_GetJumpInfo_Ack. */
    class LS2C_GetJumpInfo_Ack implements ILS2C_GetJumpInfo_Ack {

        /**
         * Constructs a new LS2C_GetJumpInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetJumpInfo_Ack);

        /** LS2C_GetJumpInfo_Ack code. */
        public code: Server2Client.LS2C_GetJumpInfo_Ack.AckCode;

        /** LS2C_GetJumpInfo_Ack missions. */
        public missions: Server2Client.LS2C_GetJumpInfo_Ack.IMissionInfo[];

        /** LS2C_GetJumpInfo_Ack expireTime. */
        public expireTime: number;

        /**
         * Decodes a LS2C_GetJumpInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetJumpInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetJumpInfo_Ack;
    }

    namespace LS2C_GetJumpInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }

        /** Properties of a MissionInfo. */
        interface IMissionInfo {

            /** MissionInfo missionId */
            missionId?: (number|null);

            /** MissionInfo param */
            param?: (number|null);

            /** MissionInfo maxParam */
            maxParam?: (number|null);

            /** MissionInfo isGot */
            isGot?: (boolean|null);

            /** MissionInfo dropId */
            dropId?: (number|null);
        }

        /** Represents a MissionInfo. */
        class MissionInfo implements IMissionInfo {

            /**
             * Constructs a new MissionInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetJumpInfo_Ack.IMissionInfo);

            /** MissionInfo missionId. */
            public missionId: number;

            /** MissionInfo param. */
            public param: number;

            /** MissionInfo maxParam. */
            public maxParam: number;

            /** MissionInfo isGot. */
            public isGot: boolean;

            /** MissionInfo dropId. */
            public dropId: number;

            /**
             * Decodes a MissionInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MissionInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetJumpInfo_Ack.MissionInfo;
        }
    }

    /** Properties of a LS2C_ClaimJumpReward_Ack. */
    interface ILS2C_ClaimJumpReward_Ack {

        /** LS2C_ClaimJumpReward_Ack code */
        code?: (Server2Client.LS2C_ClaimJumpReward_Ack.AckCode|null);

        /** LS2C_ClaimJumpReward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_ClaimJumpReward_Ack. */
    class LS2C_ClaimJumpReward_Ack implements ILS2C_ClaimJumpReward_Ack {

        /**
         * Constructs a new LS2C_ClaimJumpReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ClaimJumpReward_Ack);

        /** LS2C_ClaimJumpReward_Ack code. */
        public code: Server2Client.LS2C_ClaimJumpReward_Ack.AckCode;

        /** LS2C_ClaimJumpReward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_ClaimJumpReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ClaimJumpReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ClaimJumpReward_Ack;
    }

    namespace LS2C_ClaimJumpReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            AlreadyGot = 3,
            NotReach = 4
        }
    }

    /** Properties of a LS2C_GetJumpBindCode_Ack. */
    interface ILS2C_GetJumpBindCode_Ack {

        /** LS2C_GetJumpBindCode_Ack code */
        code?: (Server2Client.LS2C_GetJumpBindCode_Ack.AckCode|null);

        /** LS2C_GetJumpBindCode_Ack bindCode */
        bindCode?: (string|null);
    }

    /** Represents a LS2C_GetJumpBindCode_Ack. */
    class LS2C_GetJumpBindCode_Ack implements ILS2C_GetJumpBindCode_Ack {

        /**
         * Constructs a new LS2C_GetJumpBindCode_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetJumpBindCode_Ack);

        /** LS2C_GetJumpBindCode_Ack code. */
        public code: Server2Client.LS2C_GetJumpBindCode_Ack.AckCode;

        /** LS2C_GetJumpBindCode_Ack bindCode. */
        public bindCode: string;

        /**
         * Decodes a LS2C_GetJumpBindCode_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetJumpBindCode_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetJumpBindCode_Ack;
    }

    namespace LS2C_GetJumpBindCode_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }
    }

    /** Properties of a FS2C_SeenPrivateMsg_Ack. */
    interface IFS2C_SeenPrivateMsg_Ack {

        /** FS2C_SeenPrivateMsg_Ack code */
        code?: (Server2Client.FS2C_SeenPrivateMsg_Ack.AckCode|null);
    }

    /** Represents a FS2C_SeenPrivateMsg_Ack. */
    class FS2C_SeenPrivateMsg_Ack implements IFS2C_SeenPrivateMsg_Ack {

        /**
         * Constructs a new FS2C_SeenPrivateMsg_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_SeenPrivateMsg_Ack);

        /** FS2C_SeenPrivateMsg_Ack code. */
        public code: Server2Client.FS2C_SeenPrivateMsg_Ack.AckCode;

        /**
         * Decodes a FS2C_SeenPrivateMsg_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_SeenPrivateMsg_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_SeenPrivateMsg_Ack;
    }

    namespace FS2C_SeenPrivateMsg_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a FS2C_GetNotReadInfo_Ack. */
    interface IFS2C_GetNotReadInfo_Ack {

        /** FS2C_GetNotReadInfo_Ack code */
        code?: (Server2Client.FS2C_GetNotReadInfo_Ack.AckCode|null);

        /** FS2C_GetNotReadInfo_Ack info */
        info?: (Server2Client.FS2C_GetNotReadInfo_Ack.INotReadInfo[]|null);
    }

    /** Represents a FS2C_GetNotReadInfo_Ack. */
    class FS2C_GetNotReadInfo_Ack implements IFS2C_GetNotReadInfo_Ack {

        /**
         * Constructs a new FS2C_GetNotReadInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IFS2C_GetNotReadInfo_Ack);

        /** FS2C_GetNotReadInfo_Ack code. */
        public code: Server2Client.FS2C_GetNotReadInfo_Ack.AckCode;

        /** FS2C_GetNotReadInfo_Ack info. */
        public info: Server2Client.FS2C_GetNotReadInfo_Ack.INotReadInfo[];

        /**
         * Decodes a FS2C_GetNotReadInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns FS2C_GetNotReadInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_GetNotReadInfo_Ack;
    }

    namespace FS2C_GetNotReadInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a NotReadInfo. */
        interface INotReadInfo {

            /** NotReadInfo fid */
            fid?: (string|null);

            /** NotReadInfo count */
            count?: (number|null);
        }

        /** Represents a NotReadInfo. */
        class NotReadInfo implements INotReadInfo {

            /**
             * Constructs a new NotReadInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.FS2C_GetNotReadInfo_Ack.INotReadInfo);

            /** NotReadInfo fid. */
            public fid: string;

            /** NotReadInfo count. */
            public count: number;

            /**
             * Decodes a NotReadInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns NotReadInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.FS2C_GetNotReadInfo_Ack.NotReadInfo;
        }
    }

    /** Properties of a LuckyWheelMissionInfo. */
    interface ILuckyWheelMissionInfo {

        /** LuckyWheelMissionInfo missionId */
        missionId?: (number|null);

        /** LuckyWheelMissionInfo progress */
        progress?: (number|null);

        /** LuckyWheelMissionInfo maxProgress */
        maxProgress?: (number|null);

        /** LuckyWheelMissionInfo stageId */
        stageId?: (number|null);
    }

    /** Represents a LuckyWheelMissionInfo. */
    class LuckyWheelMissionInfo implements ILuckyWheelMissionInfo {

        /**
         * Constructs a new LuckyWheelMissionInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILuckyWheelMissionInfo);

        /** LuckyWheelMissionInfo missionId. */
        public missionId: number;

        /** LuckyWheelMissionInfo progress. */
        public progress: number;

        /** LuckyWheelMissionInfo maxProgress. */
        public maxProgress: number;

        /** LuckyWheelMissionInfo stageId. */
        public stageId: number;

        /**
         * Decodes a LuckyWheelMissionInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LuckyWheelMissionInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LuckyWheelMissionInfo;
    }

    namespace LuckyWheelMissionInfo {

        /** State enum. */
        enum State {
            UnFinish = 0,
            Finished = 1,
            Rewarded = 2
        }
    }

    /** Properties of a PS2C_PlanetShipLuckyWheel_Ack. */
    interface IPS2C_PlanetShipLuckyWheel_Ack {

        /** PS2C_PlanetShipLuckyWheel_Ack code */
        code?: (Server2Client.PS2C_PlanetShipLuckyWheel_Ack.AckCode|null);

        /** PS2C_PlanetShipLuckyWheel_Ack item */
        item?: (Server2Client.IItemInfo[]|null);

        /** PS2C_PlanetShipLuckyWheel_Ack coinNum */
        coinNum?: (number|null);

        /** PS2C_PlanetShipLuckyWheel_Ack missionInfo */
        missionInfo?: (Server2Client.ILuckyWheelMissionInfo[]|null);

        /** PS2C_PlanetShipLuckyWheel_Ack missionItem */
        missionItem?: (Server2Client.IItemInfo[]|null);

        /** PS2C_PlanetShipLuckyWheel_Ack wheelResultId */
        wheelResultId?: (number|null);

        /** PS2C_PlanetShipLuckyWheel_Ack blockTrans */
        blockTrans?: (boolean|null);
    }

    /** Represents a PS2C_PlanetShipLuckyWheel_Ack. */
    class PS2C_PlanetShipLuckyWheel_Ack implements IPS2C_PlanetShipLuckyWheel_Ack {

        /**
         * Constructs a new PS2C_PlanetShipLuckyWheel_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_PlanetShipLuckyWheel_Ack);

        /** PS2C_PlanetShipLuckyWheel_Ack code. */
        public code: Server2Client.PS2C_PlanetShipLuckyWheel_Ack.AckCode;

        /** PS2C_PlanetShipLuckyWheel_Ack item. */
        public item: Server2Client.IItemInfo[];

        /** PS2C_PlanetShipLuckyWheel_Ack coinNum. */
        public coinNum: number;

        /** PS2C_PlanetShipLuckyWheel_Ack missionInfo. */
        public missionInfo: Server2Client.ILuckyWheelMissionInfo[];

        /** PS2C_PlanetShipLuckyWheel_Ack missionItem. */
        public missionItem: Server2Client.IItemInfo[];

        /** PS2C_PlanetShipLuckyWheel_Ack wheelResultId. */
        public wheelResultId: number;

        /** PS2C_PlanetShipLuckyWheel_Ack blockTrans. */
        public blockTrans: boolean;

        /**
         * Decodes a PS2C_PlanetShipLuckyWheel_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetShipLuckyWheel_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_PlanetShipLuckyWheel_Ack;
    }

    namespace PS2C_PlanetShipLuckyWheel_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            CoinNotEnough = 2
        }
    }

    /** Properties of a PS2C_PlanetShipLuckyWheelMissionData_Ack. */
    interface IPS2C_PlanetShipLuckyWheelMissionData_Ack {

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack code */
        code?: (Server2Client.PS2C_PlanetShipLuckyWheelMissionData_Ack.AckCode|null);

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack missionInfo */
        missionInfo?: (Server2Client.ILuckyWheelMissionInfo[]|null);

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack singlePrice */
        singlePrice?: (number|null);

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack coinNum */
        coinNum?: (number|null);
    }

    /** Represents a PS2C_PlanetShipLuckyWheelMissionData_Ack. */
    class PS2C_PlanetShipLuckyWheelMissionData_Ack implements IPS2C_PlanetShipLuckyWheelMissionData_Ack {

        /**
         * Constructs a new PS2C_PlanetShipLuckyWheelMissionData_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_PlanetShipLuckyWheelMissionData_Ack);

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack code. */
        public code: Server2Client.PS2C_PlanetShipLuckyWheelMissionData_Ack.AckCode;

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack missionInfo. */
        public missionInfo: Server2Client.ILuckyWheelMissionInfo[];

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack singlePrice. */
        public singlePrice: number;

        /** PS2C_PlanetShipLuckyWheelMissionData_Ack coinNum. */
        public coinNum: number;

        /**
         * Decodes a PS2C_PlanetShipLuckyWheelMissionData_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_PlanetShipLuckyWheelMissionData_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_PlanetShipLuckyWheelMissionData_Ack;
    }

    namespace PS2C_PlanetShipLuckyWheelMissionData_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a PS2C_GetPlanetShipLuckyWheelMissionReward_Ack. */
    interface IPS2C_GetPlanetShipLuckyWheelMissionReward_Ack {

        /** PS2C_GetPlanetShipLuckyWheelMissionReward_Ack code */
        code?: (Server2Client.PS2C_GetPlanetShipLuckyWheelMissionReward_Ack.AckCode|null);

        /** PS2C_GetPlanetShipLuckyWheelMissionReward_Ack missionItem */
        missionItem?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_GetPlanetShipLuckyWheelMissionReward_Ack. */
    class PS2C_GetPlanetShipLuckyWheelMissionReward_Ack implements IPS2C_GetPlanetShipLuckyWheelMissionReward_Ack {

        /**
         * Constructs a new PS2C_GetPlanetShipLuckyWheelMissionReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetPlanetShipLuckyWheelMissionReward_Ack);

        /** PS2C_GetPlanetShipLuckyWheelMissionReward_Ack code. */
        public code: Server2Client.PS2C_GetPlanetShipLuckyWheelMissionReward_Ack.AckCode;

        /** PS2C_GetPlanetShipLuckyWheelMissionReward_Ack missionItem. */
        public missionItem: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_GetPlanetShipLuckyWheelMissionReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetPlanetShipLuckyWheelMissionReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetPlanetShipLuckyWheelMissionReward_Ack;
    }

    namespace PS2C_GetPlanetShipLuckyWheelMissionReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ALREADY_GET = 2,
            NOT_FINISHED = 3
        }
    }

    /** Properties of a PS2C_GetSpaceshipRoomInfo_Ack. */
    interface IPS2C_GetSpaceshipRoomInfo_Ack {

        /** PS2C_GetSpaceshipRoomInfo_Ack code */
        code?: (Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.AckCode|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack gotScoreReward */
        gotScoreReward?: (number[]|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack levelSettleInfo */
        levelSettleInfo?: (Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ILevelSettleInfo|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack isGotRankReward */
        isGotRankReward?: (boolean|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack teams */
        teams?: (Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamInfo[]|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack isDoubleWeekNotified */
        isDoubleWeekNotified?: (boolean|null);
    }

    /** Represents a PS2C_GetSpaceshipRoomInfo_Ack. */
    class PS2C_GetSpaceshipRoomInfo_Ack implements IPS2C_GetSpaceshipRoomInfo_Ack {

        /**
         * Constructs a new PS2C_GetSpaceshipRoomInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetSpaceshipRoomInfo_Ack);

        /** PS2C_GetSpaceshipRoomInfo_Ack code. */
        public code: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.AckCode;

        /** PS2C_GetSpaceshipRoomInfo_Ack gotScoreReward. */
        public gotScoreReward: number[];

        /** PS2C_GetSpaceshipRoomInfo_Ack levelSettleInfo. */
        public levelSettleInfo?: (Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ILevelSettleInfo|null);

        /** PS2C_GetSpaceshipRoomInfo_Ack isGotRankReward. */
        public isGotRankReward: boolean;

        /** PS2C_GetSpaceshipRoomInfo_Ack teams. */
        public teams: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamInfo[];

        /** PS2C_GetSpaceshipRoomInfo_Ack isDoubleWeekNotified. */
        public isDoubleWeekNotified: boolean;

        /**
         * Decodes a PS2C_GetSpaceshipRoomInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetSpaceshipRoomInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipRoomInfo_Ack;
    }

    namespace PS2C_GetSpaceshipRoomInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoRoom = 2,
            NoPlanet = 3
        }

        /** Properties of a TeamInfo. */
        interface ITeamInfo {

            /** TeamInfo Users */
            Users?: (Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamUserInfo[]|null);

            /** TeamInfo TeamId */
            TeamId?: (number|null);

            /** TeamInfo UpdateTime */
            UpdateTime?: (number|null);

            /** TeamInfo PlanetId */
            PlanetId?: (string|null);

            /** TeamInfo PlanetName */
            PlanetName?: (string|null);

            /** TeamInfo level */
            level?: (number|null);

            /** TeamInfo rank */
            rank?: (number|null);
        }

        /** Represents a TeamInfo. */
        class TeamInfo implements ITeamInfo {

            /**
             * Constructs a new TeamInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamInfo);

            /** TeamInfo Users. */
            public Users: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamUserInfo[];

            /** TeamInfo TeamId. */
            public TeamId: number;

            /** TeamInfo UpdateTime. */
            public UpdateTime: number;

            /** TeamInfo PlanetId. */
            public PlanetId: string;

            /** TeamInfo PlanetName. */
            public PlanetName: string;

            /** TeamInfo level. */
            public level: number;

            /** TeamInfo rank. */
            public rank: number;

            /**
             * Decodes a TeamInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.TeamInfo;
        }

        /** Properties of a TeamUserInfo. */
        interface ITeamUserInfo {

            /** TeamUserInfo UserId */
            UserId?: (string|null);

            /** TeamUserInfo Name */
            Name?: (string|null);

            /** TeamUserInfo Avatar */
            Avatar?: (string|null);

            /** TeamUserInfo Skin */
            Skin?: (number|null);

            /** TeamUserInfo Score */
            Score?: (number|null);

            /** TeamUserInfo AdCode */
            AdCode?: (string|null);
        }

        /** Represents a TeamUserInfo. */
        class TeamUserInfo implements ITeamUserInfo {

            /**
             * Constructs a new TeamUserInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ITeamUserInfo);

            /** TeamUserInfo UserId. */
            public UserId: string;

            /** TeamUserInfo Name. */
            public Name: string;

            /** TeamUserInfo Avatar. */
            public Avatar: string;

            /** TeamUserInfo Skin. */
            public Skin: number;

            /** TeamUserInfo Score. */
            public Score: number;

            /** TeamUserInfo AdCode. */
            public AdCode: string;

            /**
             * Decodes a TeamUserInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamUserInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.TeamUserInfo;
        }

        /** Properties of a LevelSettleInfo. */
        interface ILevelSettleInfo {

            /** LevelSettleInfo oldLevel */
            oldLevel?: (number|null);

            /** LevelSettleInfo currLevel */
            currLevel?: (number|null);

            /** LevelSettleInfo isLevelSettled */
            isLevelSettled?: (boolean|null);
        }

        /** Represents a LevelSettleInfo. */
        class LevelSettleInfo implements ILevelSettleInfo {

            /**
             * Constructs a new LevelSettleInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.ILevelSettleInfo);

            /** LevelSettleInfo oldLevel. */
            public oldLevel: number;

            /** LevelSettleInfo currLevel. */
            public currLevel: number;

            /** LevelSettleInfo isLevelSettled. */
            public isLevelSettled: boolean;

            /**
             * Decodes a LevelSettleInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns LevelSettleInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipRoomInfo_Ack.LevelSettleInfo;
        }
    }

    /** ESpaceshipTaskType enum. */
    enum ESpaceshipTaskType {
        ESpaceshipInvalid = 0,
        ESpaceshipMainGame = 1,
        ESpaceshipWorldGame = 2,
        ESpaceshipMoveBlock = 3,
        ESpaceshipMahjong = 4,
        ESpaceshipEatGrass = 5,
        ESpaceshipStackCard = 6,
        ESpaceshipWheel = 7,
        ESpaceshipWorldHelp = 8,
        ESpaceshipCard = 9,
        ESpaceshipCardBox = 10,
        ESpaceshipPostcard = 11,
        ESpaceshipPostcardBox = 12
    }

    /** SpaceshipTaskAckCode enum. */
    enum SpaceshipTaskAckCode {
        Fail = 0,
        Success = 1,
        NoRoom = 2,
        CountLimit = 3,
        TaskLimit = 4,
        NoAuth = 5,
        AbandonLimit = 6
    }

    /** Properties of a SpaceshipTask. */
    interface ISpaceshipTask {

        /** SpaceshipTask TaskId */
        TaskId?: (number|null);

        /** SpaceshipTask TaskType */
        TaskType?: (Server2Client.ESpaceshipTaskType|null);

        /** SpaceshipTask Desc */
        Desc?: (string|null);

        /** SpaceshipTask Score */
        Score?: (number|null);

        /** SpaceshipTask TimeLimit */
        TimeLimit?: (number|null);

        /** SpaceshipTask ItemId */
        ItemId?: (number|null);

        /** SpaceshipTask Progress */
        Progress?: (number|null);

        /** SpaceshipTask MaxProgress */
        MaxProgress?: (number|null);

        /** SpaceshipTask RefreshTime */
        RefreshTime?: (number|null);

        /** SpaceshipTask ExpireTime */
        ExpireTime?: (number|null);

        /** SpaceshipTask ReceiveUserId */
        ReceiveUserId?: (string|null);
    }

    /** Represents a SpaceshipTask. */
    class SpaceshipTask implements ISpaceshipTask {

        /**
         * Constructs a new SpaceshipTask.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISpaceshipTask);

        /** SpaceshipTask TaskId. */
        public TaskId: number;

        /** SpaceshipTask TaskType. */
        public TaskType: Server2Client.ESpaceshipTaskType;

        /** SpaceshipTask Desc. */
        public Desc: string;

        /** SpaceshipTask Score. */
        public Score: number;

        /** SpaceshipTask TimeLimit. */
        public TimeLimit: number;

        /** SpaceshipTask ItemId. */
        public ItemId: number;

        /** SpaceshipTask Progress. */
        public Progress: number;

        /** SpaceshipTask MaxProgress. */
        public MaxProgress: number;

        /** SpaceshipTask RefreshTime. */
        public RefreshTime: number;

        /** SpaceshipTask ExpireTime. */
        public ExpireTime: number;

        /** SpaceshipTask ReceiveUserId. */
        public ReceiveUserId: string;

        /**
         * Decodes a SpaceshipTask message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SpaceshipTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SpaceshipTask;
    }

    /** Properties of a TaskConfig. */
    interface ITaskConfig {

        /** TaskConfig SingleTaskCount */
        SingleTaskCount?: (number|null);

        /** TaskConfig SingleTaskMaxCount */
        SingleTaskMaxCount?: (number|null);

        /** TaskConfig FinishCount */
        FinishCount?: (number|null);

        /** TaskConfig FinishMaxCount */
        FinishMaxCount?: (number|null);

        /** TaskConfig DailyRipCount */
        DailyRipCount?: (number|null);

        /** TaskConfig DailyMaxRipCount */
        DailyMaxRipCount?: (number|null);

        /** TaskConfig TeamTaskMaxScore */
        TeamTaskMaxScore?: (number|null);
    }

    /** Represents a TaskConfig. */
    class TaskConfig implements ITaskConfig {

        /**
         * Constructs a new TaskConfig.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ITaskConfig);

        /** TaskConfig SingleTaskCount. */
        public SingleTaskCount: number;

        /** TaskConfig SingleTaskMaxCount. */
        public SingleTaskMaxCount: number;

        /** TaskConfig FinishCount. */
        public FinishCount: number;

        /** TaskConfig FinishMaxCount. */
        public FinishMaxCount: number;

        /** TaskConfig DailyRipCount. */
        public DailyRipCount: number;

        /** TaskConfig DailyMaxRipCount. */
        public DailyMaxRipCount: number;

        /** TaskConfig TeamTaskMaxScore. */
        public TeamTaskMaxScore: number;

        /**
         * Decodes a TaskConfig message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns TaskConfig
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.TaskConfig;
    }

    /** Properties of a PS2C_GetSpaceshipTaskInfo_Ack. */
    interface IPS2C_GetSpaceshipTaskInfo_Ack {

        /** PS2C_GetSpaceshipTaskInfo_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack info */
        info?: (Server2Client.ITaskConfig|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack refreshTasks */
        refreshTasks?: (Server2Client.ISpaceshipTask[]|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack tasks */
        tasks?: (Server2Client.ISpaceshipTask[]|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack isTeamManager */
        isTeamManager?: (boolean|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack finishedTask */
        finishedTask?: (Server2Client.ISpaceshipTask|null);
    }

    /** Represents a PS2C_GetSpaceshipTaskInfo_Ack. */
    class PS2C_GetSpaceshipTaskInfo_Ack implements IPS2C_GetSpaceshipTaskInfo_Ack {

        /**
         * Constructs a new PS2C_GetSpaceshipTaskInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetSpaceshipTaskInfo_Ack);

        /** PS2C_GetSpaceshipTaskInfo_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_GetSpaceshipTaskInfo_Ack info. */
        public info?: (Server2Client.ITaskConfig|null);

        /** PS2C_GetSpaceshipTaskInfo_Ack refreshTasks. */
        public refreshTasks: Server2Client.ISpaceshipTask[];

        /** PS2C_GetSpaceshipTaskInfo_Ack tasks. */
        public tasks: Server2Client.ISpaceshipTask[];

        /** PS2C_GetSpaceshipTaskInfo_Ack isTeamManager. */
        public isTeamManager: boolean;

        /** PS2C_GetSpaceshipTaskInfo_Ack finishedTask. */
        public finishedTask?: (Server2Client.ISpaceshipTask|null);

        /**
         * Decodes a PS2C_GetSpaceshipTaskInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetSpaceshipTaskInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipTaskInfo_Ack;
    }

    /** Properties of a PS2C_GetSpaceshipMemberContributeList_Ack. */
    interface IPS2C_GetSpaceshipMemberContributeList_Ack {

        /** PS2C_GetSpaceshipMemberContributeList_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_GetSpaceshipMemberContributeList_Ack members */
        members?: (Server2Client.PS2C_GetSpaceshipMemberContributeList_Ack.IMemberContribute[]|null);
    }

    /** Represents a PS2C_GetSpaceshipMemberContributeList_Ack. */
    class PS2C_GetSpaceshipMemberContributeList_Ack implements IPS2C_GetSpaceshipMemberContributeList_Ack {

        /**
         * Constructs a new PS2C_GetSpaceshipMemberContributeList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetSpaceshipMemberContributeList_Ack);

        /** PS2C_GetSpaceshipMemberContributeList_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_GetSpaceshipMemberContributeList_Ack members. */
        public members: Server2Client.PS2C_GetSpaceshipMemberContributeList_Ack.IMemberContribute[];

        /**
         * Decodes a PS2C_GetSpaceshipMemberContributeList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetSpaceshipMemberContributeList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipMemberContributeList_Ack;
    }

    namespace PS2C_GetSpaceshipMemberContributeList_Ack {

        /** Properties of a MemberContribute. */
        interface IMemberContribute {

            /** MemberContribute UserId */
            UserId?: (string|null);

            /** MemberContribute TotalScore */
            TotalScore?: (number|null);
        }

        /** Represents a MemberContribute. */
        class MemberContribute implements IMemberContribute {

            /**
             * Constructs a new MemberContribute.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.PS2C_GetSpaceshipMemberContributeList_Ack.IMemberContribute);

            /** MemberContribute UserId. */
            public UserId: string;

            /** MemberContribute TotalScore. */
            public TotalScore: number;

            /**
             * Decodes a MemberContribute message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns MemberContribute
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetSpaceshipMemberContributeList_Ack.MemberContribute;
        }
    }

    /** Properties of a PS2C_AcceptSpaceshipTask_Ack. */
    interface IPS2C_AcceptSpaceshipTask_Ack {

        /** PS2C_AcceptSpaceshipTask_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_AcceptSpaceshipTask_Ack personalTask */
        personalTask?: (Server2Client.ISpaceshipTask|null);

        /** PS2C_AcceptSpaceshipTask_Ack refreshTime */
        refreshTime?: (number|null);

        /** PS2C_AcceptSpaceshipTask_Ack isFinished */
        isFinished?: (boolean|null);

        /** PS2C_AcceptSpaceshipTask_Ack counterInfo */
        counterInfo?: (Server2Client.ITaskConfig|null);
    }

    /** Represents a PS2C_AcceptSpaceshipTask_Ack. */
    class PS2C_AcceptSpaceshipTask_Ack implements IPS2C_AcceptSpaceshipTask_Ack {

        /**
         * Constructs a new PS2C_AcceptSpaceshipTask_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_AcceptSpaceshipTask_Ack);

        /** PS2C_AcceptSpaceshipTask_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_AcceptSpaceshipTask_Ack personalTask. */
        public personalTask?: (Server2Client.ISpaceshipTask|null);

        /** PS2C_AcceptSpaceshipTask_Ack refreshTime. */
        public refreshTime: number;

        /** PS2C_AcceptSpaceshipTask_Ack isFinished. */
        public isFinished: boolean;

        /** PS2C_AcceptSpaceshipTask_Ack counterInfo. */
        public counterInfo?: (Server2Client.ITaskConfig|null);

        /**
         * Decodes a PS2C_AcceptSpaceshipTask_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_AcceptSpaceshipTask_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_AcceptSpaceshipTask_Ack;
    }

    /** Properties of a PS2C_AbandonSpaceshipTask_Ack. */
    interface IPS2C_AbandonSpaceshipTask_Ack {

        /** PS2C_AbandonSpaceshipTask_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_AbandonSpaceshipTask_Ack counterInfo */
        counterInfo?: (Server2Client.ITaskConfig|null);
    }

    /** Represents a PS2C_AbandonSpaceshipTask_Ack. */
    class PS2C_AbandonSpaceshipTask_Ack implements IPS2C_AbandonSpaceshipTask_Ack {

        /**
         * Constructs a new PS2C_AbandonSpaceshipTask_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_AbandonSpaceshipTask_Ack);

        /** PS2C_AbandonSpaceshipTask_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_AbandonSpaceshipTask_Ack counterInfo. */
        public counterInfo?: (Server2Client.ITaskConfig|null);

        /**
         * Decodes a PS2C_AbandonSpaceshipTask_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_AbandonSpaceshipTask_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_AbandonSpaceshipTask_Ack;
    }

    /** Properties of a PS2C_AdminRevokeSpaceshipTask_Ack. */
    interface IPS2C_AdminRevokeSpaceshipTask_Ack {

        /** PS2C_AdminRevokeSpaceshipTask_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_AdminRevokeSpaceshipTask_Ack newTask */
        newTask?: (Server2Client.ISpaceshipTask|null);

        /** PS2C_AdminRevokeSpaceshipTask_Ack counterInfo */
        counterInfo?: (Server2Client.ITaskConfig|null);
    }

    /** Represents a PS2C_AdminRevokeSpaceshipTask_Ack. */
    class PS2C_AdminRevokeSpaceshipTask_Ack implements IPS2C_AdminRevokeSpaceshipTask_Ack {

        /**
         * Constructs a new PS2C_AdminRevokeSpaceshipTask_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_AdminRevokeSpaceshipTask_Ack);

        /** PS2C_AdminRevokeSpaceshipTask_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_AdminRevokeSpaceshipTask_Ack newTask. */
        public newTask?: (Server2Client.ISpaceshipTask|null);

        /** PS2C_AdminRevokeSpaceshipTask_Ack counterInfo. */
        public counterInfo?: (Server2Client.ITaskConfig|null);

        /**
         * Decodes a PS2C_AdminRevokeSpaceshipTask_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_AdminRevokeSpaceshipTask_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_AdminRevokeSpaceshipTask_Ack;
    }

    /** Properties of a PS2C_GetRefreshSlotInfo_Ack. */
    interface IPS2C_GetRefreshSlotInfo_Ack {

        /** PS2C_GetRefreshSlotInfo_Ack code */
        code?: (Server2Client.SpaceshipTaskAckCode|null);

        /** PS2C_GetRefreshSlotInfo_Ack taskInfo */
        taskInfo?: (Server2Client.ISpaceshipTask|null);
    }

    /** Represents a PS2C_GetRefreshSlotInfo_Ack. */
    class PS2C_GetRefreshSlotInfo_Ack implements IPS2C_GetRefreshSlotInfo_Ack {

        /**
         * Constructs a new PS2C_GetRefreshSlotInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetRefreshSlotInfo_Ack);

        /** PS2C_GetRefreshSlotInfo_Ack code. */
        public code: Server2Client.SpaceshipTaskAckCode;

        /** PS2C_GetRefreshSlotInfo_Ack taskInfo. */
        public taskInfo?: (Server2Client.ISpaceshipTask|null);

        /**
         * Decodes a PS2C_GetRefreshSlotInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetRefreshSlotInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetRefreshSlotInfo_Ack;
    }

    /** Properties of a SS2C_GetSpaceshipRankInfo_Ack. */
    interface ISS2C_GetSpaceshipRankInfo_Ack {

        /** SS2C_GetSpaceshipRankInfo_Ack code */
        code?: (Server2Client.SS2C_GetSpaceshipRankInfo_Ack.AckCode|null);

        /** SS2C_GetSpaceshipRankInfo_Ack teams */
        teams?: (Server2Client.SS2C_GetSpaceshipRankInfo_Ack.ITeamInfo[]|null);
    }

    /** Represents a SS2C_GetSpaceshipRankInfo_Ack. */
    class SS2C_GetSpaceshipRankInfo_Ack implements ISS2C_GetSpaceshipRankInfo_Ack {

        /**
         * Constructs a new SS2C_GetSpaceshipRankInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetSpaceshipRankInfo_Ack);

        /** SS2C_GetSpaceshipRankInfo_Ack code. */
        public code: Server2Client.SS2C_GetSpaceshipRankInfo_Ack.AckCode;

        /** SS2C_GetSpaceshipRankInfo_Ack teams. */
        public teams: Server2Client.SS2C_GetSpaceshipRankInfo_Ack.ITeamInfo[];

        /**
         * Decodes a SS2C_GetSpaceshipRankInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetSpaceshipRankInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetSpaceshipRankInfo_Ack;
    }

    namespace SS2C_GetSpaceshipRankInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a TeamInfo. */
        interface ITeamInfo {

            /** TeamInfo PlanetId */
            PlanetId?: (string|null);

            /** TeamInfo PlanetName */
            PlanetName?: (string|null);

            /** TeamInfo score */
            score?: (number|null);
        }

        /** Represents a TeamInfo. */
        class TeamInfo implements ITeamInfo {

            /**
             * Constructs a new TeamInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.SS2C_GetSpaceshipRankInfo_Ack.ITeamInfo);

            /** TeamInfo PlanetId. */
            public PlanetId: string;

            /** TeamInfo PlanetName. */
            public PlanetName: string;

            /** TeamInfo score. */
            public score: number;

            /**
             * Decodes a TeamInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TeamInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetSpaceshipRankInfo_Ack.TeamInfo;
        }
    }

    /** Properties of a PS2C_ClaimSpaceshipRankReward_Ack. */
    interface IPS2C_ClaimSpaceshipRankReward_Ack {

        /** PS2C_ClaimSpaceshipRankReward_Ack code */
        code?: (Server2Client.PS2C_ClaimSpaceshipRankReward_Ack.AckCode|null);

        /** PS2C_ClaimSpaceshipRankReward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_ClaimSpaceshipRankReward_Ack. */
    class PS2C_ClaimSpaceshipRankReward_Ack implements IPS2C_ClaimSpaceshipRankReward_Ack {

        /**
         * Constructs a new PS2C_ClaimSpaceshipRankReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimSpaceshipRankReward_Ack);

        /** PS2C_ClaimSpaceshipRankReward_Ack code. */
        public code: Server2Client.PS2C_ClaimSpaceshipRankReward_Ack.AckCode;

        /** PS2C_ClaimSpaceshipRankReward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_ClaimSpaceshipRankReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimSpaceshipRankReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimSpaceshipRankReward_Ack;
    }

    namespace PS2C_ClaimSpaceshipRankReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyGot = 2,
            NotReach = 3
        }
    }

    /** Properties of a PS2C_ClaimSpaceshipScoreReward_Ack. */
    interface IPS2C_ClaimSpaceshipScoreReward_Ack {

        /** PS2C_ClaimSpaceshipScoreReward_Ack code */
        code?: (Server2Client.PS2C_ClaimSpaceshipScoreReward_Ack.AckCode|null);

        /** PS2C_ClaimSpaceshipScoreReward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);

        /** PS2C_ClaimSpaceshipScoreReward_Ack gotScoreReward */
        gotScoreReward?: (number[]|null);
    }

    /** Represents a PS2C_ClaimSpaceshipScoreReward_Ack. */
    class PS2C_ClaimSpaceshipScoreReward_Ack implements IPS2C_ClaimSpaceshipScoreReward_Ack {

        /**
         * Constructs a new PS2C_ClaimSpaceshipScoreReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimSpaceshipScoreReward_Ack);

        /** PS2C_ClaimSpaceshipScoreReward_Ack code. */
        public code: Server2Client.PS2C_ClaimSpaceshipScoreReward_Ack.AckCode;

        /** PS2C_ClaimSpaceshipScoreReward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /** PS2C_ClaimSpaceshipScoreReward_Ack gotScoreReward. */
        public gotScoreReward: number[];

        /**
         * Decodes a PS2C_ClaimSpaceshipScoreReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimSpaceshipScoreReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimSpaceshipScoreReward_Ack;
    }

    namespace PS2C_ClaimSpaceshipScoreReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyGot = 2,
            NotReach = 3
        }
    }

    /** Properties of a PS2C_SpaceshipLevelSettle_Ack. */
    interface IPS2C_SpaceshipLevelSettle_Ack {

        /** PS2C_SpaceshipLevelSettle_Ack code */
        code?: (Server2Client.PS2C_SpaceshipLevelSettle_Ack.AckCode|null);
    }

    /** Represents a PS2C_SpaceshipLevelSettle_Ack. */
    class PS2C_SpaceshipLevelSettle_Ack implements IPS2C_SpaceshipLevelSettle_Ack {

        /**
         * Constructs a new PS2C_SpaceshipLevelSettle_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_SpaceshipLevelSettle_Ack);

        /** PS2C_SpaceshipLevelSettle_Ack code. */
        public code: Server2Client.PS2C_SpaceshipLevelSettle_Ack.AckCode;

        /**
         * Decodes a PS2C_SpaceshipLevelSettle_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_SpaceshipLevelSettle_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_SpaceshipLevelSettle_Ack;
    }

    namespace PS2C_SpaceshipLevelSettle_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a LS2C_GetPayConfig_Ack. */
    interface ILS2C_GetPayConfig_Ack {

        /** LS2C_GetPayConfig_Ack code */
        code?: (Server2Client.LS2C_GetPayConfig_Ack.AckCode|null);

        /** LS2C_GetPayConfig_Ack appId */
        appId?: (string|null);

        /** LS2C_GetPayConfig_Ack offerId */
        offerId?: (string|null);

        /** LS2C_GetPayConfig_Ack payPublicKey */
        payPublicKey?: (string|null);

        /** LS2C_GetPayConfig_Ack gameType */
        gameType?: (number|null);

        /** LS2C_GetPayConfig_Ack channel */
        channel?: (number|null);

        /** LS2C_GetPayConfig_Ack appPlatform */
        appPlatform?: (number|null);

        /** LS2C_GetPayConfig_Ack osType */
        osType?: (number|null);
    }

    /** Represents a LS2C_GetPayConfig_Ack. */
    class LS2C_GetPayConfig_Ack implements ILS2C_GetPayConfig_Ack {

        /**
         * Constructs a new LS2C_GetPayConfig_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetPayConfig_Ack);

        /** LS2C_GetPayConfig_Ack code. */
        public code: Server2Client.LS2C_GetPayConfig_Ack.AckCode;

        /** LS2C_GetPayConfig_Ack appId. */
        public appId: string;

        /** LS2C_GetPayConfig_Ack offerId. */
        public offerId: string;

        /** LS2C_GetPayConfig_Ack payPublicKey. */
        public payPublicKey: string;

        /** LS2C_GetPayConfig_Ack gameType. */
        public gameType: number;

        /** LS2C_GetPayConfig_Ack channel. */
        public channel: number;

        /** LS2C_GetPayConfig_Ack appPlatform. */
        public appPlatform: number;

        /** LS2C_GetPayConfig_Ack osType. */
        public osType: number;

        /**
         * Decodes a LS2C_GetPayConfig_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetPayConfig_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPayConfig_Ack;
    }

    namespace LS2C_GetPayConfig_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            PayConfigNotExist = 2
        }
    }

    /** Properties of a LS2C_GetPlayerBenefits_Ack. */
    interface ILS2C_GetPlayerBenefits_Ack {

        /** LS2C_GetPlayerBenefits_Ack code */
        code?: (Server2Client.LS2C_GetPlayerBenefits_Ack.AckCode|null);

        /** LS2C_GetPlayerBenefits_Ack adFree */
        adFree?: (Server2Client.LS2C_GetPlayerBenefits_Ack.IAdFreeInfo[]|null);

        /** LS2C_GetPlayerBenefits_Ack hasPaid */
        hasPaid?: (boolean|null);

        /** LS2C_GetPlayerBenefits_Ack isShow */
        isShow?: (boolean|null);
    }

    /** Represents a LS2C_GetPlayerBenefits_Ack. */
    class LS2C_GetPlayerBenefits_Ack implements ILS2C_GetPlayerBenefits_Ack {

        /**
         * Constructs a new LS2C_GetPlayerBenefits_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetPlayerBenefits_Ack);

        /** LS2C_GetPlayerBenefits_Ack code. */
        public code: Server2Client.LS2C_GetPlayerBenefits_Ack.AckCode;

        /** LS2C_GetPlayerBenefits_Ack adFree. */
        public adFree: Server2Client.LS2C_GetPlayerBenefits_Ack.IAdFreeInfo[];

        /** LS2C_GetPlayerBenefits_Ack hasPaid. */
        public hasPaid: boolean;

        /** LS2C_GetPlayerBenefits_Ack isShow. */
        public isShow: boolean;

        /**
         * Decodes a LS2C_GetPlayerBenefits_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetPlayerBenefits_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPlayerBenefits_Ack;
    }

    namespace LS2C_GetPlayerBenefits_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of an AdFreeInfo. */
        interface IAdFreeInfo {

            /** AdFreeInfo skuId */
            skuId?: (number|null);

            /** AdFreeInfo expireTime */
            expireTime?: (number|null);
        }

        /** Represents an AdFreeInfo. */
        class AdFreeInfo implements IAdFreeInfo {

            /**
             * Constructs a new AdFreeInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetPlayerBenefits_Ack.IAdFreeInfo);

            /** AdFreeInfo skuId. */
            public skuId: number;

            /** AdFreeInfo expireTime. */
            public expireTime: number;

            /**
             * Decodes an AdFreeInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns AdFreeInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPlayerBenefits_Ack.AdFreeInfo;
        }
    }

    /** Properties of a LS2C_GetSkuList_Ack. */
    interface ILS2C_GetSkuList_Ack {

        /** LS2C_GetSkuList_Ack code */
        code?: (Server2Client.LS2C_GetSkuList_Ack.AckCode|null);

        /** LS2C_GetSkuList_Ack skus */
        skus?: (Server2Client.LS2C_GetSkuList_Ack.ISkuInfo[]|null);

        /** LS2C_GetSkuList_Ack canPay */
        canPay?: (boolean|null);

        /** LS2C_GetSkuList_Ack alert */
        alert?: (boolean|null);
    }

    /** Represents a LS2C_GetSkuList_Ack. */
    class LS2C_GetSkuList_Ack implements ILS2C_GetSkuList_Ack {

        /**
         * Constructs a new LS2C_GetSkuList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetSkuList_Ack);

        /** LS2C_GetSkuList_Ack code. */
        public code: Server2Client.LS2C_GetSkuList_Ack.AckCode;

        /** LS2C_GetSkuList_Ack skus. */
        public skus: Server2Client.LS2C_GetSkuList_Ack.ISkuInfo[];

        /** LS2C_GetSkuList_Ack canPay. */
        public canPay: boolean;

        /** LS2C_GetSkuList_Ack alert. */
        public alert: boolean;

        /**
         * Decodes a LS2C_GetSkuList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetSkuList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetSkuList_Ack;
    }

    namespace LS2C_GetSkuList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a SkuInfo. */
        interface ISkuInfo {

            /** SkuInfo skuId */
            skuId?: (number|null);

            /** SkuInfo skuType */
            skuType?: (number|null);

            /** SkuInfo interval */
            interval?: (number|null);

            /** SkuInfo price */
            price?: (number|null);

            /** SkuInfo oldPrice */
            oldPrice?: (number|null);

            /** SkuInfo dropId */
            dropId?: (number|null);

            /** SkuInfo desc */
            desc?: (string|null);

            /** SkuInfo active */
            active?: (boolean|null);

            /** SkuInfo boughtTimes */
            boughtTimes?: (number|null);

            /** SkuInfo limit */
            limit?: (number|null);

            /** SkuInfo exDropId */
            exDropId?: (number|null);

            /** SkuInfo limitType */
            limitType?: (number|null);

            /** SkuInfo items */
            items?: (Server2Client.IItemInfo[]|null);

            /** SkuInfo exItems */
            exItems?: (Server2Client.IItemInfo[]|null);
        }

        /** Represents a SkuInfo. */
        class SkuInfo implements ISkuInfo {

            /**
             * Constructs a new SkuInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetSkuList_Ack.ISkuInfo);

            /** SkuInfo skuId. */
            public skuId: number;

            /** SkuInfo skuType. */
            public skuType: number;

            /** SkuInfo interval. */
            public interval: number;

            /** SkuInfo price. */
            public price: number;

            /** SkuInfo oldPrice. */
            public oldPrice: number;

            /** SkuInfo dropId. */
            public dropId: number;

            /** SkuInfo desc. */
            public desc: string;

            /** SkuInfo active. */
            public active: boolean;

            /** SkuInfo boughtTimes. */
            public boughtTimes: number;

            /** SkuInfo limit. */
            public limit: number;

            /** SkuInfo exDropId. */
            public exDropId: number;

            /** SkuInfo limitType. */
            public limitType: number;

            /** SkuInfo items. */
            public items: Server2Client.IItemInfo[];

            /** SkuInfo exItems. */
            public exItems: Server2Client.IItemInfo[];

            /**
             * Decodes a SkuInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns SkuInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetSkuList_Ack.SkuInfo;
        }
    }

    /** EPayOrderState enum. */
    enum EPayOrderState {
        Init = 0,
        ClientFail = 1,
        PlatformFail = 2,
        Paid = 199,
        Delivered = 200,
        Refunding = 210,
        RefundClose = 211,
        RefundError = 212,
        Refunded = 213,
        Closing = 299,
        Closed = 300,
        VerifyNoPay = -1
    }

    /** Properties of an OrderMsg. */
    interface IOrderMsg {

        /** OrderMsg orderId */
        orderId?: (string|null);

        /** OrderMsg state */
        state?: (Server2Client.EPayOrderState|null);

        /** OrderMsg skuId */
        skuId?: (number|null);

        /** OrderMsg price */
        price?: (number|null);

        /** OrderMsg buyQuantity */
        buyQuantity?: (number|null);

        /** OrderMsg createTime */
        createTime?: (number|null);

        /** OrderMsg params */
        params?: (string|null);

        /** OrderMsg desc */
        desc?: (string|null);

        /** OrderMsg appId */
        appId?: (string|null);

        /** OrderMsg offerId */
        offerId?: (string|null);

        /** OrderMsg payPublicKey */
        payPublicKey?: (string|null);

        /** OrderMsg qrCodeImage */
        qrCodeImage?: (string|null);

        /** OrderMsg expireTime */
        expireTime?: (number|null);

        /** OrderMsg signature */
        signature?: (string|null);

        /** OrderMsg thirdOrderId */
        thirdOrderId?: (string|null);

        /** OrderMsg thirdOrderInfo */
        thirdOrderInfo?: (string|null);

        /** OrderMsg thirdSkuId */
        thirdSkuId?: (string|null);
    }

    /** Represents an OrderMsg. */
    class OrderMsg implements IOrderMsg {

        /**
         * Constructs a new OrderMsg.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IOrderMsg);

        /** OrderMsg orderId. */
        public orderId: string;

        /** OrderMsg state. */
        public state: Server2Client.EPayOrderState;

        /** OrderMsg skuId. */
        public skuId: number;

        /** OrderMsg price. */
        public price: number;

        /** OrderMsg buyQuantity. */
        public buyQuantity: number;

        /** OrderMsg createTime. */
        public createTime: number;

        /** OrderMsg params. */
        public params: string;

        /** OrderMsg desc. */
        public desc: string;

        /** OrderMsg appId. */
        public appId: string;

        /** OrderMsg offerId. */
        public offerId: string;

        /** OrderMsg payPublicKey. */
        public payPublicKey: string;

        /** OrderMsg qrCodeImage. */
        public qrCodeImage: string;

        /** OrderMsg expireTime. */
        public expireTime: number;

        /** OrderMsg signature. */
        public signature: string;

        /** OrderMsg thirdOrderId. */
        public thirdOrderId: string;

        /** OrderMsg thirdOrderInfo. */
        public thirdOrderInfo: string;

        /** OrderMsg thirdSkuId. */
        public thirdSkuId: string;

        /**
         * Decodes an OrderMsg message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns OrderMsg
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.OrderMsg;
    }

    /** Properties of a LS2C_CreatePayOrder_Ack. */
    interface ILS2C_CreatePayOrder_Ack {

        /** LS2C_CreatePayOrder_Ack code */
        code?: (Server2Client.LS2C_CreatePayOrder_Ack.AckCode|null);

        /** LS2C_CreatePayOrder_Ack order */
        order?: (Server2Client.IOrderMsg|null);

        /** LS2C_CreatePayOrder_Ack bNeedRecharge */
        bNeedRecharge?: (boolean|null);

        /** LS2C_CreatePayOrder_Ack sandbox */
        sandbox?: (boolean|null);
    }

    /** Represents a LS2C_CreatePayOrder_Ack. */
    class LS2C_CreatePayOrder_Ack implements ILS2C_CreatePayOrder_Ack {

        /**
         * Constructs a new LS2C_CreatePayOrder_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CreatePayOrder_Ack);

        /** LS2C_CreatePayOrder_Ack code. */
        public code: Server2Client.LS2C_CreatePayOrder_Ack.AckCode;

        /** LS2C_CreatePayOrder_Ack order. */
        public order?: (Server2Client.IOrderMsg|null);

        /** LS2C_CreatePayOrder_Ack bNeedRecharge. */
        public bNeedRecharge: boolean;

        /** LS2C_CreatePayOrder_Ack sandbox. */
        public sandbox: boolean;

        /**
         * Decodes a LS2C_CreatePayOrder_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CreatePayOrder_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CreatePayOrder_Ack;
    }

    namespace LS2C_CreatePayOrder_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            PayConfNotFound = 2,
            PlatformNotSupport = 3,
            OsTypeNotSupport = 4,
            PayClosed = 5,
            CreateTooFast = 6,
            TokenInvalid = 7
        }
    }

    /** Properties of a LS2C_PayDeliver_Ack. */
    interface ILS2C_PayDeliver_Ack {

        /** LS2C_PayDeliver_Ack code */
        code?: (Server2Client.LS2C_PayDeliver_Ack.AckCode|null);

        /** LS2C_PayDeliver_Ack order */
        order?: (Server2Client.IOrderMsg|null);
    }

    /** Represents a LS2C_PayDeliver_Ack. */
    class LS2C_PayDeliver_Ack implements ILS2C_PayDeliver_Ack {

        /**
         * Constructs a new LS2C_PayDeliver_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_PayDeliver_Ack);

        /** LS2C_PayDeliver_Ack code. */
        public code: Server2Client.LS2C_PayDeliver_Ack.AckCode;

        /** LS2C_PayDeliver_Ack order. */
        public order?: (Server2Client.IOrderMsg|null);

        /**
         * Decodes a LS2C_PayDeliver_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_PayDeliver_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_PayDeliver_Ack;
    }

    namespace LS2C_PayDeliver_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            OrderNotFound = 2,
            PayTypeInvalid = 3,
            AccessTokenInvalid = 4,
            SessionKeyInvalid = 5
        }
    }

    /** Properties of a DeliverOrderInfo. */
    interface IDeliverOrderInfo {

        /** DeliverOrderInfo orderId */
        orderId?: (string|null);

        /** DeliverOrderInfo items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a DeliverOrderInfo. */
    class DeliverOrderInfo implements IDeliverOrderInfo {

        /**
         * Constructs a new DeliverOrderInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IDeliverOrderInfo);

        /** DeliverOrderInfo orderId. */
        public orderId: string;

        /** DeliverOrderInfo items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a DeliverOrderInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns DeliverOrderInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.DeliverOrderInfo;
    }

    /** Properties of a LS2C_QueryPayNotDeliverOrder_Ack. */
    interface ILS2C_QueryPayNotDeliverOrder_Ack {

        /** LS2C_QueryPayNotDeliverOrder_Ack code */
        code?: (Server2Client.LS2C_QueryPayNotDeliverOrder_Ack.AckCode|null);

        /** LS2C_QueryPayNotDeliverOrder_Ack orders */
        orders?: (Server2Client.IOrderMsg[]|null);

        /** LS2C_QueryPayNotDeliverOrder_Ack deliverOrders */
        deliverOrders?: (Server2Client.IDeliverOrderInfo[]|null);
    }

    /** Represents a LS2C_QueryPayNotDeliverOrder_Ack. */
    class LS2C_QueryPayNotDeliverOrder_Ack implements ILS2C_QueryPayNotDeliverOrder_Ack {

        /**
         * Constructs a new LS2C_QueryPayNotDeliverOrder_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_QueryPayNotDeliverOrder_Ack);

        /** LS2C_QueryPayNotDeliverOrder_Ack code. */
        public code: Server2Client.LS2C_QueryPayNotDeliverOrder_Ack.AckCode;

        /** LS2C_QueryPayNotDeliverOrder_Ack orders. */
        public orders: Server2Client.IOrderMsg[];

        /** LS2C_QueryPayNotDeliverOrder_Ack deliverOrders. */
        public deliverOrders: Server2Client.IDeliverOrderInfo[];

        /**
         * Decodes a LS2C_QueryPayNotDeliverOrder_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_QueryPayNotDeliverOrder_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_QueryPayNotDeliverOrder_Ack;
    }

    namespace LS2C_QueryPayNotDeliverOrder_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a NewYearDinnerReward. */
    interface INewYearDinnerReward {

        /** NewYearDinnerReward id */
        id?: (number|null);

        /** NewYearDinnerReward type */
        type?: (number|null);

        /** NewYearDinnerReward timestamp */
        timestamp?: (number|null);

        /** NewYearDinnerReward title */
        title?: (string|null);

        /** NewYearDinnerReward desc */
        desc?: (string|null);

        /** NewYearDinnerReward content */
        content?: (string|null);

        /** NewYearDinnerReward extension */
        extension?: (string|null);

        /** NewYearDinnerReward appId */
        appId?: (string|null);

        /** NewYearDinnerReward items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a NewYearDinnerReward. */
    class NewYearDinnerReward implements INewYearDinnerReward {

        /**
         * Constructs a new NewYearDinnerReward.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.INewYearDinnerReward);

        /** NewYearDinnerReward id. */
        public id: number;

        /** NewYearDinnerReward type. */
        public type: number;

        /** NewYearDinnerReward timestamp. */
        public timestamp: number;

        /** NewYearDinnerReward title. */
        public title: string;

        /** NewYearDinnerReward desc. */
        public desc: string;

        /** NewYearDinnerReward content. */
        public content: string;

        /** NewYearDinnerReward extension. */
        public extension: string;

        /** NewYearDinnerReward appId. */
        public appId: string;

        /** NewYearDinnerReward items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a NewYearDinnerReward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns NewYearDinnerReward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.NewYearDinnerReward;
    }

    /** Properties of a NewYearDinnerTask. */
    interface INewYearDinnerTask {

        /** NewYearDinnerTask id */
        id?: (number|null);

        /** NewYearDinnerTask progress */
        progress?: (number|null);

        /** NewYearDinnerTask maxProgress */
        maxProgress?: (number|null);

        /** NewYearDinnerTask missionCount */
        missionCount?: (number|null);

        /** NewYearDinnerTask maxMissionCount */
        maxMissionCount?: (number|null);
    }

    /** Represents a NewYearDinnerTask. */
    class NewYearDinnerTask implements INewYearDinnerTask {

        /**
         * Constructs a new NewYearDinnerTask.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.INewYearDinnerTask);

        /** NewYearDinnerTask id. */
        public id: number;

        /** NewYearDinnerTask progress. */
        public progress: number;

        /** NewYearDinnerTask maxProgress. */
        public maxProgress: number;

        /** NewYearDinnerTask missionCount. */
        public missionCount: number;

        /** NewYearDinnerTask maxMissionCount. */
        public maxMissionCount: number;

        /**
         * Decodes a NewYearDinnerTask message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns NewYearDinnerTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.NewYearDinnerTask;
    }

    /** Properties of a LS2C_GetNewYearDinnerInfo_Ack. */
    interface ILS2C_GetNewYearDinnerInfo_Ack {

        /** LS2C_GetNewYearDinnerInfo_Ack code */
        code?: (Server2Client.LS2C_GetNewYearDinnerInfo_Ack.AckCode|null);

        /** LS2C_GetNewYearDinnerInfo_Ack scratchCardCount */
        scratchCardCount?: (number|null);

        /** LS2C_GetNewYearDinnerInfo_Ack name */
        name?: (string|null);

        /** LS2C_GetNewYearDinnerInfo_Ack address */
        address?: (string|null);

        /** LS2C_GetNewYearDinnerInfo_Ack phone */
        phone?: (string|null);

        /** LS2C_GetNewYearDinnerInfo_Ack rewards */
        rewards?: (Server2Client.INewYearDinnerReward[]|null);

        /** LS2C_GetNewYearDinnerInfo_Ack tasks */
        tasks?: (Server2Client.INewYearDinnerTask[]|null);
    }

    /** Represents a LS2C_GetNewYearDinnerInfo_Ack. */
    class LS2C_GetNewYearDinnerInfo_Ack implements ILS2C_GetNewYearDinnerInfo_Ack {

        /**
         * Constructs a new LS2C_GetNewYearDinnerInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetNewYearDinnerInfo_Ack);

        /** LS2C_GetNewYearDinnerInfo_Ack code. */
        public code: Server2Client.LS2C_GetNewYearDinnerInfo_Ack.AckCode;

        /** LS2C_GetNewYearDinnerInfo_Ack scratchCardCount. */
        public scratchCardCount: number;

        /** LS2C_GetNewYearDinnerInfo_Ack name. */
        public name: string;

        /** LS2C_GetNewYearDinnerInfo_Ack address. */
        public address: string;

        /** LS2C_GetNewYearDinnerInfo_Ack phone. */
        public phone: string;

        /** LS2C_GetNewYearDinnerInfo_Ack rewards. */
        public rewards: Server2Client.INewYearDinnerReward[];

        /** LS2C_GetNewYearDinnerInfo_Ack tasks. */
        public tasks: Server2Client.INewYearDinnerTask[];

        /**
         * Decodes a LS2C_GetNewYearDinnerInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetNewYearDinnerInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetNewYearDinnerInfo_Ack;
    }

    namespace LS2C_GetNewYearDinnerInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }
    }

    /** Properties of a LS2C_ClaimNewYearDinnerReward_Ack. */
    interface ILS2C_ClaimNewYearDinnerReward_Ack {

        /** LS2C_ClaimNewYearDinnerReward_Ack code */
        code?: (Server2Client.LS2C_ClaimNewYearDinnerReward_Ack.AckCode|null);

        /** LS2C_ClaimNewYearDinnerReward_Ack scratchCardCount */
        scratchCardCount?: (number|null);

        /** LS2C_ClaimNewYearDinnerReward_Ack rewards */
        rewards?: (Server2Client.INewYearDinnerReward[]|null);
    }

    /** Represents a LS2C_ClaimNewYearDinnerReward_Ack. */
    class LS2C_ClaimNewYearDinnerReward_Ack implements ILS2C_ClaimNewYearDinnerReward_Ack {

        /**
         * Constructs a new LS2C_ClaimNewYearDinnerReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ClaimNewYearDinnerReward_Ack);

        /** LS2C_ClaimNewYearDinnerReward_Ack code. */
        public code: Server2Client.LS2C_ClaimNewYearDinnerReward_Ack.AckCode;

        /** LS2C_ClaimNewYearDinnerReward_Ack scratchCardCount. */
        public scratchCardCount: number;

        /** LS2C_ClaimNewYearDinnerReward_Ack rewards. */
        public rewards: Server2Client.INewYearDinnerReward[];

        /**
         * Decodes a LS2C_ClaimNewYearDinnerReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ClaimNewYearDinnerReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ClaimNewYearDinnerReward_Ack;
    }

    namespace LS2C_ClaimNewYearDinnerReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            AlreadyReceived = 3,
            NotReach = 4
        }
    }

    /** Properties of a LS2C_NewYearDinnerBookLive_Ack. */
    interface ILS2C_NewYearDinnerBookLive_Ack {

        /** LS2C_NewYearDinnerBookLive_Ack code */
        code?: (Server2Client.LS2C_NewYearDinnerBookLive_Ack.AckCode|null);
    }

    /** Represents a LS2C_NewYearDinnerBookLive_Ack. */
    class LS2C_NewYearDinnerBookLive_Ack implements ILS2C_NewYearDinnerBookLive_Ack {

        /**
         * Constructs a new LS2C_NewYearDinnerBookLive_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_NewYearDinnerBookLive_Ack);

        /** LS2C_NewYearDinnerBookLive_Ack code. */
        public code: Server2Client.LS2C_NewYearDinnerBookLive_Ack.AckCode;

        /**
         * Decodes a LS2C_NewYearDinnerBookLive_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_NewYearDinnerBookLive_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_NewYearDinnerBookLive_Ack;
    }

    namespace LS2C_NewYearDinnerBookLive_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2,
            AlreadyReserved = 3
        }
    }

    /** Properties of a LS2C_NewYearDinnerFillAddress_Ack. */
    interface ILS2C_NewYearDinnerFillAddress_Ack {

        /** LS2C_NewYearDinnerFillAddress_Ack code */
        code?: (Server2Client.LS2C_NewYearDinnerFillAddress_Ack.AckCode|null);
    }

    /** Represents a LS2C_NewYearDinnerFillAddress_Ack. */
    class LS2C_NewYearDinnerFillAddress_Ack implements ILS2C_NewYearDinnerFillAddress_Ack {

        /**
         * Constructs a new LS2C_NewYearDinnerFillAddress_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_NewYearDinnerFillAddress_Ack);

        /** LS2C_NewYearDinnerFillAddress_Ack code. */
        public code: Server2Client.LS2C_NewYearDinnerFillAddress_Ack.AckCode;

        /**
         * Decodes a LS2C_NewYearDinnerFillAddress_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_NewYearDinnerFillAddress_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_NewYearDinnerFillAddress_Ack;
    }

    namespace LS2C_NewYearDinnerFillAddress_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            ActivityNotOpen = 2
        }
    }

    /** Properties of a PS2C_QRCodeInfo_Ack. */
    interface IPS2C_QRCodeInfo_Ack {

        /** PS2C_QRCodeInfo_Ack code */
        code?: (Server2Client.PS2C_QRCodeInfo_Ack.AckCode|null);

        /** PS2C_QRCodeInfo_Ack uploadTime */
        uploadTime?: (number|null);

        /** PS2C_QRCodeInfo_Ack todayCanUpload */
        todayCanUpload?: (boolean|null);

        /** PS2C_QRCodeInfo_Ack expireTime */
        expireTime?: (number|null);
    }

    /** Represents a PS2C_QRCodeInfo_Ack. */
    class PS2C_QRCodeInfo_Ack implements IPS2C_QRCodeInfo_Ack {

        /**
         * Constructs a new PS2C_QRCodeInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_QRCodeInfo_Ack);

        /** PS2C_QRCodeInfo_Ack code. */
        public code: Server2Client.PS2C_QRCodeInfo_Ack.AckCode;

        /** PS2C_QRCodeInfo_Ack uploadTime. */
        public uploadTime: number;

        /** PS2C_QRCodeInfo_Ack todayCanUpload. */
        public todayCanUpload: boolean;

        /** PS2C_QRCodeInfo_Ack expireTime. */
        public expireTime: number;

        /**
         * Decodes a PS2C_QRCodeInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_QRCodeInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_QRCodeInfo_Ack;
    }

    namespace PS2C_QRCodeInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a PS2C_QRCodeToken_Ack. */
    interface IPS2C_QRCodeToken_Ack {

        /** PS2C_QRCodeToken_Ack code */
        code?: (Server2Client.PS2C_QRCodeToken_Ack.AckCode|null);

        /** PS2C_QRCodeToken_Ack token */
        token?: (string|null);
    }

    /** Represents a PS2C_QRCodeToken_Ack. */
    class PS2C_QRCodeToken_Ack implements IPS2C_QRCodeToken_Ack {

        /**
         * Constructs a new PS2C_QRCodeToken_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_QRCodeToken_Ack);

        /** PS2C_QRCodeToken_Ack code. */
        public code: Server2Client.PS2C_QRCodeToken_Ack.AckCode;

        /** PS2C_QRCodeToken_Ack token. */
        public token: string;

        /**
         * Decodes a PS2C_QRCodeToken_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_QRCodeToken_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_QRCodeToken_Ack;
    }

    namespace PS2C_QRCodeToken_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoPermission = 2,
            NoQRCode = 3
        }
    }

    /** Properties of a LS2C_GetClaimCoinInfo_Ack. */
    interface ILS2C_GetClaimCoinInfo_Ack {

        /** LS2C_GetClaimCoinInfo_Ack code */
        code?: (Server2Client.LS2C_GetClaimCoinInfo_Ack.AckCode|null);

        /** LS2C_GetClaimCoinInfo_Ack watchedNum */
        watchedNum?: (number|null);

        /** LS2C_GetClaimCoinInfo_Ack totalNum */
        totalNum?: (number|null);

        /** LS2C_GetClaimCoinInfo_Ack coinNum */
        coinNum?: (number|null);

        /** LS2C_GetClaimCoinInfo_Ack canFreeGet */
        canFreeGet?: (boolean|null);
    }

    /** Represents a LS2C_GetClaimCoinInfo_Ack. */
    class LS2C_GetClaimCoinInfo_Ack implements ILS2C_GetClaimCoinInfo_Ack {

        /**
         * Constructs a new LS2C_GetClaimCoinInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetClaimCoinInfo_Ack);

        /** LS2C_GetClaimCoinInfo_Ack code. */
        public code: Server2Client.LS2C_GetClaimCoinInfo_Ack.AckCode;

        /** LS2C_GetClaimCoinInfo_Ack watchedNum. */
        public watchedNum: number;

        /** LS2C_GetClaimCoinInfo_Ack totalNum. */
        public totalNum: number;

        /** LS2C_GetClaimCoinInfo_Ack coinNum. */
        public coinNum: number;

        /** LS2C_GetClaimCoinInfo_Ack canFreeGet. */
        public canFreeGet: boolean;

        /**
         * Decodes a LS2C_GetClaimCoinInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetClaimCoinInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetClaimCoinInfo_Ack;
    }

    namespace LS2C_GetClaimCoinInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a SS2C_FullServerCollectFortuneTotalCount_Ack. */
    interface ISS2C_FullServerCollectFortuneTotalCount_Ack {

        /** SS2C_FullServerCollectFortuneTotalCount_Ack code */
        code?: (Server2Client.SS2C_FullServerCollectFortuneTotalCount_Ack.AckCode|null);

        /** SS2C_FullServerCollectFortuneTotalCount_Ack totalCount */
        totalCount?: (number|null);
    }

    /** Represents a SS2C_FullServerCollectFortuneTotalCount_Ack. */
    class SS2C_FullServerCollectFortuneTotalCount_Ack implements ISS2C_FullServerCollectFortuneTotalCount_Ack {

        /**
         * Constructs a new SS2C_FullServerCollectFortuneTotalCount_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_FullServerCollectFortuneTotalCount_Ack);

        /** SS2C_FullServerCollectFortuneTotalCount_Ack code. */
        public code: Server2Client.SS2C_FullServerCollectFortuneTotalCount_Ack.AckCode;

        /** SS2C_FullServerCollectFortuneTotalCount_Ack totalCount. */
        public totalCount: number;

        /**
         * Decodes a SS2C_FullServerCollectFortuneTotalCount_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_FullServerCollectFortuneTotalCount_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_FullServerCollectFortuneTotalCount_Ack;
    }

    namespace SS2C_FullServerCollectFortuneTotalCount_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_CollectFortuneActivityInfo_Ack. */
    interface ILS2C_CollectFortuneActivityInfo_Ack {

        /** LS2C_CollectFortuneActivityInfo_Ack code */
        code?: (Server2Client.LS2C_CollectFortuneActivityInfo_Ack.AckCode|null);

        /** LS2C_CollectFortuneActivityInfo_Ack gotStages */
        gotStages?: (number[]|null);
    }

    /** Represents a LS2C_CollectFortuneActivityInfo_Ack. */
    class LS2C_CollectFortuneActivityInfo_Ack implements ILS2C_CollectFortuneActivityInfo_Ack {

        /**
         * Constructs a new LS2C_CollectFortuneActivityInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CollectFortuneActivityInfo_Ack);

        /** LS2C_CollectFortuneActivityInfo_Ack code. */
        public code: Server2Client.LS2C_CollectFortuneActivityInfo_Ack.AckCode;

        /** LS2C_CollectFortuneActivityInfo_Ack gotStages. */
        public gotStages: number[];

        /**
         * Decodes a LS2C_CollectFortuneActivityInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CollectFortuneActivityInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CollectFortuneActivityInfo_Ack;
    }

    namespace LS2C_CollectFortuneActivityInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetCollectFortuneActivityReward_Ack. */
    interface ILS2C_GetCollectFortuneActivityReward_Ack {

        /** LS2C_GetCollectFortuneActivityReward_Ack code */
        code?: (Server2Client.LS2C_GetCollectFortuneActivityReward_Ack.AckCode|null);

        /** LS2C_GetCollectFortuneActivityReward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetCollectFortuneActivityReward_Ack. */
    class LS2C_GetCollectFortuneActivityReward_Ack implements ILS2C_GetCollectFortuneActivityReward_Ack {

        /**
         * Constructs a new LS2C_GetCollectFortuneActivityReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetCollectFortuneActivityReward_Ack);

        /** LS2C_GetCollectFortuneActivityReward_Ack code. */
        public code: Server2Client.LS2C_GetCollectFortuneActivityReward_Ack.AckCode;

        /** LS2C_GetCollectFortuneActivityReward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetCollectFortuneActivityReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetCollectFortuneActivityReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCollectFortuneActivityReward_Ack;
    }

    namespace LS2C_GetCollectFortuneActivityReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyGot = 2
        }
    }

    /** Properties of a LS2C_CollectFortuneConfigData_Ack. */
    interface ILS2C_CollectFortuneConfigData_Ack {

        /** LS2C_CollectFortuneConfigData_Ack code */
        code?: (Server2Client.LS2C_CollectFortuneConfigData_Ack.AckCode|null);

        /** LS2C_CollectFortuneConfigData_Ack fullServerAwards */
        fullServerAwards?: (Server2Client.LS2C_CollectFortuneConfigData_Ack.ICollectFortuneAwardConfig[]|null);
    }

    /** Represents a LS2C_CollectFortuneConfigData_Ack. */
    class LS2C_CollectFortuneConfigData_Ack implements ILS2C_CollectFortuneConfigData_Ack {

        /**
         * Constructs a new LS2C_CollectFortuneConfigData_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CollectFortuneConfigData_Ack);

        /** LS2C_CollectFortuneConfigData_Ack code. */
        public code: Server2Client.LS2C_CollectFortuneConfigData_Ack.AckCode;

        /** LS2C_CollectFortuneConfigData_Ack fullServerAwards. */
        public fullServerAwards: Server2Client.LS2C_CollectFortuneConfigData_Ack.ICollectFortuneAwardConfig[];

        /**
         * Decodes a LS2C_CollectFortuneConfigData_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CollectFortuneConfigData_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CollectFortuneConfigData_Ack;
    }

    namespace LS2C_CollectFortuneConfigData_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }

        /** Properties of a CollectFortuneAwardConfig. */
        interface ICollectFortuneAwardConfig {

            /** CollectFortuneAwardConfig rankLevel */
            rankLevel?: (number|null);

            /** CollectFortuneAwardConfig cardNum */
            cardNum?: (number|null);

            /** CollectFortuneAwardConfig dropId */
            dropId?: (number|null);
        }

        /** Represents a CollectFortuneAwardConfig. */
        class CollectFortuneAwardConfig implements ICollectFortuneAwardConfig {

            /**
             * Constructs a new CollectFortuneAwardConfig.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_CollectFortuneConfigData_Ack.ICollectFortuneAwardConfig);

            /** CollectFortuneAwardConfig rankLevel. */
            public rankLevel: number;

            /** CollectFortuneAwardConfig cardNum. */
            public cardNum: number;

            /** CollectFortuneAwardConfig dropId. */
            public dropId: number;

            /**
             * Decodes a CollectFortuneAwardConfig message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns CollectFortuneAwardConfig
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CollectFortuneConfigData_Ack.CollectFortuneAwardConfig;
        }
    }

    /** Properties of a CS2C_WishBottleRedDot_Ack. */
    interface ICS2C_WishBottleRedDot_Ack {

        /** CS2C_WishBottleRedDot_Ack code */
        code?: (Server2Client.CS2C_WishBottleRedDot_Ack.AckCode|null);

        /** CS2C_WishBottleRedDot_Ack myRedDot */
        myRedDot?: (boolean|null);

        /** CS2C_WishBottleRedDot_Ack getRedDot */
        getRedDot?: (boolean|null);
    }

    /** Represents a CS2C_WishBottleRedDot_Ack. */
    class CS2C_WishBottleRedDot_Ack implements ICS2C_WishBottleRedDot_Ack {

        /**
         * Constructs a new CS2C_WishBottleRedDot_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ICS2C_WishBottleRedDot_Ack);

        /** CS2C_WishBottleRedDot_Ack code. */
        public code: Server2Client.CS2C_WishBottleRedDot_Ack.AckCode;

        /** CS2C_WishBottleRedDot_Ack myRedDot. */
        public myRedDot: boolean;

        /** CS2C_WishBottleRedDot_Ack getRedDot. */
        public getRedDot: boolean;

        /**
         * Decodes a CS2C_WishBottleRedDot_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CS2C_WishBottleRedDot_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.CS2C_WishBottleRedDot_Ack;
    }

    namespace CS2C_WishBottleRedDot_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GachaMachineInfo_Ack. */
    interface ILS2C_GachaMachineInfo_Ack {

        /** LS2C_GachaMachineInfo_Ack code */
        code?: (Server2Client.LS2C_GachaMachineInfo_Ack.AckCode|null);

        /** LS2C_GachaMachineInfo_Ack gachaTicketNum */
        gachaTicketNum?: (number|null);
    }

    /** Represents a LS2C_GachaMachineInfo_Ack. */
    class LS2C_GachaMachineInfo_Ack implements ILS2C_GachaMachineInfo_Ack {

        /**
         * Constructs a new LS2C_GachaMachineInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GachaMachineInfo_Ack);

        /** LS2C_GachaMachineInfo_Ack code. */
        public code: Server2Client.LS2C_GachaMachineInfo_Ack.AckCode;

        /** LS2C_GachaMachineInfo_Ack gachaTicketNum. */
        public gachaTicketNum: number;

        /**
         * Decodes a LS2C_GachaMachineInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GachaMachineInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GachaMachineInfo_Ack;
    }

    namespace LS2C_GachaMachineInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GachaMachine_Ack. */
    interface ILS2C_GachaMachine_Ack {

        /** LS2C_GachaMachine_Ack code */
        code?: (Server2Client.LS2C_GachaMachine_Ack.AckCode|null);

        /** LS2C_GachaMachine_Ack items */
        items?: (Server2Client.IItemInfo[]|null);

        /** LS2C_GachaMachine_Ack gachaTicketNum */
        gachaTicketNum?: (number|null);
    }

    /** Represents a LS2C_GachaMachine_Ack. */
    class LS2C_GachaMachine_Ack implements ILS2C_GachaMachine_Ack {

        /**
         * Constructs a new LS2C_GachaMachine_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GachaMachine_Ack);

        /** LS2C_GachaMachine_Ack code. */
        public code: Server2Client.LS2C_GachaMachine_Ack.AckCode;

        /** LS2C_GachaMachine_Ack items. */
        public items: Server2Client.IItemInfo[];

        /** LS2C_GachaMachine_Ack gachaTicketNum. */
        public gachaTicketNum: number;

        /**
         * Decodes a LS2C_GachaMachine_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GachaMachine_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GachaMachine_Ack;
    }

    namespace LS2C_GachaMachine_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnoughCoin = 2
        }
    }

    /** Properties of a LS2C_CardExchangeGiftBoxInfo_Ack. */
    interface ILS2C_CardExchangeGiftBoxInfo_Ack {

        /** LS2C_CardExchangeGiftBoxInfo_Ack code */
        code?: (Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.AckCode|null);

        /** LS2C_CardExchangeGiftBoxInfo_Ack starsNum */
        starsNum?: (number|null);

        /** LS2C_CardExchangeGiftBoxInfo_Ack boxes */
        boxes?: (Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.IBoxInfo[]|null);
    }

    /** Represents a LS2C_CardExchangeGiftBoxInfo_Ack. */
    class LS2C_CardExchangeGiftBoxInfo_Ack implements ILS2C_CardExchangeGiftBoxInfo_Ack {

        /**
         * Constructs a new LS2C_CardExchangeGiftBoxInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CardExchangeGiftBoxInfo_Ack);

        /** LS2C_CardExchangeGiftBoxInfo_Ack code. */
        public code: Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.AckCode;

        /** LS2C_CardExchangeGiftBoxInfo_Ack starsNum. */
        public starsNum: number;

        /** LS2C_CardExchangeGiftBoxInfo_Ack boxes. */
        public boxes: Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.IBoxInfo[];

        /**
         * Decodes a LS2C_CardExchangeGiftBoxInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CardExchangeGiftBoxInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack;
    }

    namespace LS2C_CardExchangeGiftBoxInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }

        /** Properties of a BoxInfo. */
        interface IBoxInfo {

            /** BoxInfo id */
            id?: (number|null);

            /** BoxInfo costStars */
            costStars?: (number|null);

            /** BoxInfo cd */
            cd?: (number|null);
        }

        /** Represents a BoxInfo. */
        class BoxInfo implements IBoxInfo {

            /**
             * Constructs a new BoxInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.IBoxInfo);

            /** BoxInfo id. */
            public id: number;

            /** BoxInfo costStars. */
            public costStars: number;

            /** BoxInfo cd. */
            public cd: number;

            /**
             * Decodes a BoxInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns BoxInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CardExchangeGiftBoxInfo_Ack.BoxInfo;
        }
    }

    /** Properties of a LS2C_CardExchangeGiftBox_Ack. */
    interface ILS2C_CardExchangeGiftBox_Ack {

        /** LS2C_CardExchangeGiftBox_Ack code */
        code?: (Server2Client.LS2C_CardExchangeGiftBox_Ack.AckCode|null);

        /** LS2C_CardExchangeGiftBox_Ack starsNum */
        starsNum?: (number|null);

        /** LS2C_CardExchangeGiftBox_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_CardExchangeGiftBox_Ack. */
    class LS2C_CardExchangeGiftBox_Ack implements ILS2C_CardExchangeGiftBox_Ack {

        /**
         * Constructs a new LS2C_CardExchangeGiftBox_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CardExchangeGiftBox_Ack);

        /** LS2C_CardExchangeGiftBox_Ack code. */
        public code: Server2Client.LS2C_CardExchangeGiftBox_Ack.AckCode;

        /** LS2C_CardExchangeGiftBox_Ack starsNum. */
        public starsNum: number;

        /** LS2C_CardExchangeGiftBox_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_CardExchangeGiftBox_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CardExchangeGiftBox_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CardExchangeGiftBox_Ack;
    }

    namespace LS2C_CardExchangeGiftBox_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            StarsNotEnough = 3,
            InCD = 4,
            InvalidBoxId = 5
        }
    }

    /** Properties of a LS2C_GetCardBagCollectReward_Ack. */
    interface ILS2C_GetCardBagCollectReward_Ack {

        /** LS2C_GetCardBagCollectReward_Ack code */
        code?: (Server2Client.LS2C_GetCardBagCollectReward_Ack.AckCode|null);

        /** LS2C_GetCardBagCollectReward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetCardBagCollectReward_Ack. */
    class LS2C_GetCardBagCollectReward_Ack implements ILS2C_GetCardBagCollectReward_Ack {

        /**
         * Constructs a new LS2C_GetCardBagCollectReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetCardBagCollectReward_Ack);

        /** LS2C_GetCardBagCollectReward_Ack code. */
        public code: Server2Client.LS2C_GetCardBagCollectReward_Ack.AckCode;

        /** LS2C_GetCardBagCollectReward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetCardBagCollectReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetCardBagCollectReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetCardBagCollectReward_Ack;
    }

    namespace LS2C_GetCardBagCollectReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            AlreadyGot = 3,
            CardNotFull = 4
        }
    }

    /** Properties of a SS2C_WorldGameAwardInfo_Ack. */
    interface ISS2C_WorldGameAwardInfo_Ack {

        /** SS2C_WorldGameAwardInfo_Ack code */
        code?: (Server2Client.SS2C_WorldGameAwardInfo_Ack.AckCode|null);

        /** SS2C_WorldGameAwardInfo_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_WorldGameAwardInfo_Ack. */
    class SS2C_WorldGameAwardInfo_Ack implements ISS2C_WorldGameAwardInfo_Ack {

        /**
         * Constructs a new SS2C_WorldGameAwardInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_WorldGameAwardInfo_Ack);

        /** SS2C_WorldGameAwardInfo_Ack code. */
        public code: Server2Client.SS2C_WorldGameAwardInfo_Ack.AckCode;

        /** SS2C_WorldGameAwardInfo_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_WorldGameAwardInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_WorldGameAwardInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_WorldGameAwardInfo_Ack;
    }

    namespace SS2C_WorldGameAwardInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_StatisticsAdd_Ack. */
    interface ILS2C_StatisticsAdd_Ack {

        /** LS2C_StatisticsAdd_Ack code */
        code?: (Server2Client.LS2C_StatisticsAdd_Ack.AckCode|null);
    }

    /** Represents a LS2C_StatisticsAdd_Ack. */
    class LS2C_StatisticsAdd_Ack implements ILS2C_StatisticsAdd_Ack {

        /**
         * Constructs a new LS2C_StatisticsAdd_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_StatisticsAdd_Ack);

        /** LS2C_StatisticsAdd_Ack code. */
        public code: Server2Client.LS2C_StatisticsAdd_Ack.AckCode;

        /**
         * Decodes a LS2C_StatisticsAdd_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_StatisticsAdd_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_StatisticsAdd_Ack;
    }

    namespace LS2C_StatisticsAdd_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_StatisticsGet_Ack. */
    interface ILS2C_StatisticsGet_Ack {

        /** LS2C_StatisticsGet_Ack code */
        code?: (Server2Client.LS2C_StatisticsGet_Ack.AckCode|null);

        /** LS2C_StatisticsGet_Ack totalAdNum */
        totalAdNum?: (number|null);

        /** LS2C_StatisticsGet_Ack payAmount */
        payAmount?: (number|null);
    }

    /** Represents a LS2C_StatisticsGet_Ack. */
    class LS2C_StatisticsGet_Ack implements ILS2C_StatisticsGet_Ack {

        /**
         * Constructs a new LS2C_StatisticsGet_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_StatisticsGet_Ack);

        /** LS2C_StatisticsGet_Ack code. */
        public code: Server2Client.LS2C_StatisticsGet_Ack.AckCode;

        /** LS2C_StatisticsGet_Ack totalAdNum. */
        public totalAdNum: number;

        /** LS2C_StatisticsGet_Ack payAmount. */
        public payAmount: number;

        /**
         * Decodes a LS2C_StatisticsGet_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_StatisticsGet_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_StatisticsGet_Ack;
    }

    namespace LS2C_StatisticsGet_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_RedDotInfo_Ack. */
    interface ILS2C_RedDotInfo_Ack {

        /** LS2C_RedDotInfo_Ack code */
        code?: (Server2Client.LS2C_RedDotInfo_Ack.AckCode|null);

        /** LS2C_RedDotInfo_Ack redDots */
        redDots?: (Server2Client.LS2C_RedDotInfo_Ack.IRedDotInfo[]|null);
    }

    /** Represents a LS2C_RedDotInfo_Ack. */
    class LS2C_RedDotInfo_Ack implements ILS2C_RedDotInfo_Ack {

        /**
         * Constructs a new LS2C_RedDotInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_RedDotInfo_Ack);

        /** LS2C_RedDotInfo_Ack code. */
        public code: Server2Client.LS2C_RedDotInfo_Ack.AckCode;

        /** LS2C_RedDotInfo_Ack redDots. */
        public redDots: Server2Client.LS2C_RedDotInfo_Ack.IRedDotInfo[];

        /**
         * Decodes a LS2C_RedDotInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_RedDotInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_RedDotInfo_Ack;
    }

    namespace LS2C_RedDotInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a RedDotInfo. */
        interface IRedDotInfo {

            /** RedDotInfo type */
            type?: (common_protocol.RedDotType|null);

            /** RedDotInfo value */
            value?: (number[]|null);
        }

        /** Represents a RedDotInfo. */
        class RedDotInfo implements IRedDotInfo {

            /**
             * Constructs a new RedDotInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_RedDotInfo_Ack.IRedDotInfo);

            /** RedDotInfo type. */
            public type: common_protocol.RedDotType;

            /** RedDotInfo value. */
            public value: number[];

            /**
             * Decodes a RedDotInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns RedDotInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_RedDotInfo_Ack.RedDotInfo;
        }
    }

    /** Properties of a LS2C_ReadRedDot_Ack. */
    interface ILS2C_ReadRedDot_Ack {

        /** LS2C_ReadRedDot_Ack code */
        code?: (Server2Client.LS2C_ReadRedDot_Ack.AckCode|null);
    }

    /** Represents a LS2C_ReadRedDot_Ack. */
    class LS2C_ReadRedDot_Ack implements ILS2C_ReadRedDot_Ack {

        /**
         * Constructs a new LS2C_ReadRedDot_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ReadRedDot_Ack);

        /** LS2C_ReadRedDot_Ack code. */
        public code: Server2Client.LS2C_ReadRedDot_Ack.AckCode;

        /**
         * Decodes a LS2C_ReadRedDot_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ReadRedDot_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ReadRedDot_Ack;
    }

    namespace LS2C_ReadRedDot_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_SetPlayerGender_Ack. */
    interface ILS2C_SetPlayerGender_Ack {

        /** LS2C_SetPlayerGender_Ack code */
        code?: (Server2Client.LS2C_SetPlayerGender_Ack.AckCode|null);
    }

    /** Represents a LS2C_SetPlayerGender_Ack. */
    class LS2C_SetPlayerGender_Ack implements ILS2C_SetPlayerGender_Ack {

        /**
         * Constructs a new LS2C_SetPlayerGender_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SetPlayerGender_Ack);

        /** LS2C_SetPlayerGender_Ack code. */
        public code: Server2Client.LS2C_SetPlayerGender_Ack.AckCode;

        /**
         * Decodes a LS2C_SetPlayerGender_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SetPlayerGender_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SetPlayerGender_Ack;
    }

    namespace LS2C_SetPlayerGender_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_SetTitle_Ack. */
    interface ILS2C_SetTitle_Ack {

        /** LS2C_SetTitle_Ack code */
        code?: (Server2Client.LS2C_SetTitle_Ack.AckCode|null);
    }

    /** Represents a LS2C_SetTitle_Ack. */
    class LS2C_SetTitle_Ack implements ILS2C_SetTitle_Ack {

        /**
         * Constructs a new LS2C_SetTitle_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SetTitle_Ack);

        /** LS2C_SetTitle_Ack code. */
        public code: Server2Client.LS2C_SetTitle_Ack.AckCode;

        /**
         * Decodes a LS2C_SetTitle_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SetTitle_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SetTitle_Ack;
    }

    namespace LS2C_SetTitle_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotUnlock = 2
        }
    }

    /** Properties of a LS2C_GetTitle_Ack. */
    interface ILS2C_GetTitle_Ack {

        /** LS2C_GetTitle_Ack code */
        code?: (Server2Client.LS2C_GetTitle_Ack.AckCode|null);

        /** LS2C_GetTitle_Ack currentId */
        currentId?: (number|null);

        /** LS2C_GetTitle_Ack titles */
        titles?: (Server2Client.LS2C_GetTitle_Ack.ITitleInfo[]|null);
    }

    /** Represents a LS2C_GetTitle_Ack. */
    class LS2C_GetTitle_Ack implements ILS2C_GetTitle_Ack {

        /**
         * Constructs a new LS2C_GetTitle_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetTitle_Ack);

        /** LS2C_GetTitle_Ack code. */
        public code: Server2Client.LS2C_GetTitle_Ack.AckCode;

        /** LS2C_GetTitle_Ack currentId. */
        public currentId: number;

        /** LS2C_GetTitle_Ack titles. */
        public titles: Server2Client.LS2C_GetTitle_Ack.ITitleInfo[];

        /**
         * Decodes a LS2C_GetTitle_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetTitle_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetTitle_Ack;
    }

    namespace LS2C_GetTitle_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a TitleInfo. */
        interface ITitleInfo {

            /** TitleInfo id */
            id?: (number|null);

            /** TitleInfo redDot */
            redDot?: (boolean|null);
        }

        /** Represents a TitleInfo. */
        class TitleInfo implements ITitleInfo {

            /**
             * Constructs a new TitleInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetTitle_Ack.ITitleInfo);

            /** TitleInfo id. */
            public id: number;

            /** TitleInfo redDot. */
            public redDot: boolean;

            /**
             * Decodes a TitleInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns TitleInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetTitle_Ack.TitleInfo;
        }
    }

    /** Properties of a SS2C_GetDouYinSubscribeAward_Ack. */
    interface ISS2C_GetDouYinSubscribeAward_Ack {

        /** SS2C_GetDouYinSubscribeAward_Ack code */
        code?: (Server2Client.SS2C_GetDouYinSubscribeAward_Ack.AckCode|null);

        /** SS2C_GetDouYinSubscribeAward_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_GetDouYinSubscribeAward_Ack. */
    class SS2C_GetDouYinSubscribeAward_Ack implements ISS2C_GetDouYinSubscribeAward_Ack {

        /**
         * Constructs a new SS2C_GetDouYinSubscribeAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetDouYinSubscribeAward_Ack);

        /** SS2C_GetDouYinSubscribeAward_Ack code. */
        public code: Server2Client.SS2C_GetDouYinSubscribeAward_Ack.AckCode;

        /** SS2C_GetDouYinSubscribeAward_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_GetDouYinSubscribeAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetDouYinSubscribeAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetDouYinSubscribeAward_Ack;
    }

    namespace SS2C_GetDouYinSubscribeAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyGot = 2
        }
    }

    /** Properties of a LS2C_ExchangeShopInfo_Ack. */
    interface ILS2C_ExchangeShopInfo_Ack {

        /** LS2C_ExchangeShopInfo_Ack code */
        code?: (Server2Client.LS2C_ExchangeShopInfo_Ack.AckCode|null);

        /** LS2C_ExchangeShopInfo_Ack items */
        items?: (Server2Client.LS2C_ExchangeShopInfo_Ack.IExchangeShopItem[]|null);
    }

    /** Represents a LS2C_ExchangeShopInfo_Ack. */
    class LS2C_ExchangeShopInfo_Ack implements ILS2C_ExchangeShopInfo_Ack {

        /**
         * Constructs a new LS2C_ExchangeShopInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ExchangeShopInfo_Ack);

        /** LS2C_ExchangeShopInfo_Ack code. */
        public code: Server2Client.LS2C_ExchangeShopInfo_Ack.AckCode;

        /** LS2C_ExchangeShopInfo_Ack items. */
        public items: Server2Client.LS2C_ExchangeShopInfo_Ack.IExchangeShopItem[];

        /**
         * Decodes a LS2C_ExchangeShopInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ExchangeShopInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ExchangeShopInfo_Ack;
    }

    namespace LS2C_ExchangeShopInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of an ExchangeShopItem. */
        interface IExchangeShopItem {

            /** ExchangeShopItem id */
            id?: (number|null);

            /** ExchangeShopItem itemId */
            itemId?: (number|null);

            /** ExchangeShopItem itemNum */
            itemNum?: (number|null);

            /** ExchangeShopItem limit */
            limit?: (number|null);

            /** ExchangeShopItem bought */
            bought?: (number|null);

            /** ExchangeShopItem dropId */
            dropId?: (number|null);

            /** ExchangeShopItem items */
            items?: (Server2Client.IItemInfo[]|null);

            /** ExchangeShopItem exchangeType */
            exchangeType?: (number|null);

            /** ExchangeShopItem pageType */
            pageType?: (number|null);
        }

        /** Represents an ExchangeShopItem. */
        class ExchangeShopItem implements IExchangeShopItem {

            /**
             * Constructs a new ExchangeShopItem.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_ExchangeShopInfo_Ack.IExchangeShopItem);

            /** ExchangeShopItem id. */
            public id: number;

            /** ExchangeShopItem itemId. */
            public itemId: number;

            /** ExchangeShopItem itemNum. */
            public itemNum: number;

            /** ExchangeShopItem limit. */
            public limit: number;

            /** ExchangeShopItem bought. */
            public bought: number;

            /** ExchangeShopItem dropId. */
            public dropId: number;

            /** ExchangeShopItem items. */
            public items: Server2Client.IItemInfo[];

            /** ExchangeShopItem exchangeType. */
            public exchangeType: number;

            /** ExchangeShopItem pageType. */
            public pageType: number;

            /**
             * Decodes an ExchangeShopItem message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns ExchangeShopItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ExchangeShopInfo_Ack.ExchangeShopItem;
        }
    }

    /** Properties of a LS2C_Exchange_Ack. */
    interface ILS2C_Exchange_Ack {

        /** LS2C_Exchange_Ack code */
        code?: (Server2Client.LS2C_Exchange_Ack.AckCode|null);

        /** LS2C_Exchange_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_Exchange_Ack. */
    class LS2C_Exchange_Ack implements ILS2C_Exchange_Ack {

        /**
         * Constructs a new LS2C_Exchange_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_Exchange_Ack);

        /** LS2C_Exchange_Ack code. */
        public code: Server2Client.LS2C_Exchange_Ack.AckCode;

        /** LS2C_Exchange_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_Exchange_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_Exchange_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_Exchange_Ack;
    }

    namespace LS2C_Exchange_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnough = 2,
            Limit = 3
        }
    }

    /** Properties of a PS2C_Exchange_Ack. */
    interface IPS2C_Exchange_Ack {

        /** PS2C_Exchange_Ack code */
        code?: (Server2Client.PS2C_Exchange_Ack.AckCode|null);

        /** PS2C_Exchange_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_Exchange_Ack. */
    class PS2C_Exchange_Ack implements IPS2C_Exchange_Ack {

        /**
         * Constructs a new PS2C_Exchange_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_Exchange_Ack);

        /** PS2C_Exchange_Ack code. */
        public code: Server2Client.PS2C_Exchange_Ack.AckCode;

        /** PS2C_Exchange_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_Exchange_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_Exchange_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_Exchange_Ack;
    }

    namespace PS2C_Exchange_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnough = 2,
            Limit = 3
        }
    }

    /** Properties of a LS2C_GetDiamond_Ack. */
    interface ILS2C_GetDiamond_Ack {

        /** LS2C_GetDiamond_Ack code */
        code?: (Server2Client.LS2C_GetDiamond_Ack.AckCode|null);

        /** LS2C_GetDiamond_Ack diamond */
        diamond?: (number|null);
    }

    /** Represents a LS2C_GetDiamond_Ack. */
    class LS2C_GetDiamond_Ack implements ILS2C_GetDiamond_Ack {

        /**
         * Constructs a new LS2C_GetDiamond_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetDiamond_Ack);

        /** LS2C_GetDiamond_Ack code. */
        public code: Server2Client.LS2C_GetDiamond_Ack.AckCode;

        /** LS2C_GetDiamond_Ack diamond. */
        public diamond: number;

        /**
         * Decodes a LS2C_GetDiamond_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetDiamond_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetDiamond_Ack;
    }

    namespace LS2C_GetDiamond_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_DiamondCostConfig_Ack. */
    interface ILS2C_DiamondCostConfig_Ack {

        /** LS2C_DiamondCostConfig_Ack code */
        code?: (Server2Client.LS2C_DiamondCostConfig_Ack.AckCode|null);

        /** LS2C_DiamondCostConfig_Ack isEnable */
        isEnable?: (boolean|null);

        /** LS2C_DiamondCostConfig_Ack configs */
        configs?: (Server2Client.LS2C_DiamondCostConfig_Ack.IDiamondCostConfig[]|null);
    }

    /** Represents a LS2C_DiamondCostConfig_Ack. */
    class LS2C_DiamondCostConfig_Ack implements ILS2C_DiamondCostConfig_Ack {

        /**
         * Constructs a new LS2C_DiamondCostConfig_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_DiamondCostConfig_Ack);

        /** LS2C_DiamondCostConfig_Ack code. */
        public code: Server2Client.LS2C_DiamondCostConfig_Ack.AckCode;

        /** LS2C_DiamondCostConfig_Ack isEnable. */
        public isEnable: boolean;

        /** LS2C_DiamondCostConfig_Ack configs. */
        public configs: Server2Client.LS2C_DiamondCostConfig_Ack.IDiamondCostConfig[];

        /**
         * Decodes a LS2C_DiamondCostConfig_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_DiamondCostConfig_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_DiamondCostConfig_Ack;
    }

    namespace LS2C_DiamondCostConfig_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a DiamondCostConfig. */
        interface IDiamondCostConfig {

            /** DiamondCostConfig costType */
            costType?: (common_protocol.EDiamondCostType|null);

            /** DiamondCostConfig costNum */
            costNum?: (number|null);
        }

        /** Represents a DiamondCostConfig. */
        class DiamondCostConfig implements IDiamondCostConfig {

            /**
             * Constructs a new DiamondCostConfig.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_DiamondCostConfig_Ack.IDiamondCostConfig);

            /** DiamondCostConfig costType. */
            public costType: common_protocol.EDiamondCostType;

            /** DiamondCostConfig costNum. */
            public costNum: number;

            /**
             * Decodes a DiamondCostConfig message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns DiamondCostConfig
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_DiamondCostConfig_Ack.DiamondCostConfig;
        }
    }

    /** Properties of a LS2C_CostDiamond_Ack. */
    interface ILS2C_CostDiamond_Ack {

        /** LS2C_CostDiamond_Ack code */
        code?: (Server2Client.LS2C_CostDiamond_Ack.AckCode|null);

        /** LS2C_CostDiamond_Ack orderId */
        orderId?: (string|null);

        /** LS2C_CostDiamond_Ack diamond */
        diamond?: (number|null);

        /** LS2C_CostDiamond_Ack costType */
        costType?: (common_protocol.EDiamondCostType|null);
    }

    /** Represents a LS2C_CostDiamond_Ack. */
    class LS2C_CostDiamond_Ack implements ILS2C_CostDiamond_Ack {

        /**
         * Constructs a new LS2C_CostDiamond_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CostDiamond_Ack);

        /** LS2C_CostDiamond_Ack code. */
        public code: Server2Client.LS2C_CostDiamond_Ack.AckCode;

        /** LS2C_CostDiamond_Ack orderId. */
        public orderId: string;

        /** LS2C_CostDiamond_Ack diamond. */
        public diamond: number;

        /** LS2C_CostDiamond_Ack costType. */
        public costType: common_protocol.EDiamondCostType;

        /**
         * Decodes a LS2C_CostDiamond_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CostDiamond_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CostDiamond_Ack;
    }

    namespace LS2C_CostDiamond_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnough = 2,
            AlreadyCost = 3,
            NotOpen = 4
        }
    }

    /** EDrawMapType enum. */
    enum EDrawMapType {
        EDrawMapTypeChange = 0,
        EDrawMapTypeUfo = 1,
        EDrawMapTypeCountdown = 2,
        EDrawMapTypeRandom = 3,
        EDrawMapTypeCoin = 4
    }

    /** Properties of a DrawMapInfo. */
    interface IDrawMapInfo {

        /** DrawMapInfo id */
        id?: (number|null);

        /** DrawMapInfo type */
        type?: (Server2Client.EDrawMapType|null);

        /** DrawMapInfo background */
        background?: (string|null);
    }

    /** Represents a DrawMapInfo. */
    class DrawMapInfo implements IDrawMapInfo {

        /**
         * Constructs a new DrawMapInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IDrawMapInfo);

        /** DrawMapInfo id. */
        public id: number;

        /** DrawMapInfo type. */
        public type: Server2Client.EDrawMapType;

        /** DrawMapInfo background. */
        public background: string;

        /**
         * Decodes a DrawMapInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns DrawMapInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.DrawMapInfo;
    }

    /** Properties of a LS2C_BackFlowDrawMapsInfo_Ack. */
    interface ILS2C_BackFlowDrawMapsInfo_Ack {

        /** LS2C_BackFlowDrawMapsInfo_Ack code */
        code?: (Server2Client.LS2C_BackFlowDrawMapsInfo_Ack.AckCode|null);

        /** LS2C_BackFlowDrawMapsInfo_Ack leftDrawNum */
        leftDrawNum?: (number|null);

        /** LS2C_BackFlowDrawMapsInfo_Ack currentMap */
        currentMap?: (Server2Client.IDrawMapInfo|null);

        /** LS2C_BackFlowDrawMapsInfo_Ack maps */
        maps?: (Server2Client.IDrawMapInfo[]|null);
    }

    /** Represents a LS2C_BackFlowDrawMapsInfo_Ack. */
    class LS2C_BackFlowDrawMapsInfo_Ack implements ILS2C_BackFlowDrawMapsInfo_Ack {

        /**
         * Constructs a new LS2C_BackFlowDrawMapsInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_BackFlowDrawMapsInfo_Ack);

        /** LS2C_BackFlowDrawMapsInfo_Ack code. */
        public code: Server2Client.LS2C_BackFlowDrawMapsInfo_Ack.AckCode;

        /** LS2C_BackFlowDrawMapsInfo_Ack leftDrawNum. */
        public leftDrawNum: number;

        /** LS2C_BackFlowDrawMapsInfo_Ack currentMap. */
        public currentMap?: (Server2Client.IDrawMapInfo|null);

        /** LS2C_BackFlowDrawMapsInfo_Ack maps. */
        public maps: Server2Client.IDrawMapInfo[];

        /**
         * Decodes a LS2C_BackFlowDrawMapsInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_BackFlowDrawMapsInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_BackFlowDrawMapsInfo_Ack;
    }

    namespace LS2C_BackFlowDrawMapsInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotOpen = 2,
            AlreadyDraw = 3
        }
    }

    /** Properties of a LS2C_BackFlowDrawMap_Ack. */
    interface ILS2C_BackFlowDrawMap_Ack {

        /** LS2C_BackFlowDrawMap_Ack code */
        code?: (Server2Client.LS2C_BackFlowDrawMap_Ack.AckCode|null);

        /** LS2C_BackFlowDrawMap_Ack currentMap */
        currentMap?: (Server2Client.IDrawMapInfo|null);

        /** LS2C_BackFlowDrawMap_Ack leftDrawNum */
        leftDrawNum?: (number|null);
    }

    /** Represents a LS2C_BackFlowDrawMap_Ack. */
    class LS2C_BackFlowDrawMap_Ack implements ILS2C_BackFlowDrawMap_Ack {

        /**
         * Constructs a new LS2C_BackFlowDrawMap_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_BackFlowDrawMap_Ack);

        /** LS2C_BackFlowDrawMap_Ack code. */
        public code: Server2Client.LS2C_BackFlowDrawMap_Ack.AckCode;

        /** LS2C_BackFlowDrawMap_Ack currentMap. */
        public currentMap?: (Server2Client.IDrawMapInfo|null);

        /** LS2C_BackFlowDrawMap_Ack leftDrawNum. */
        public leftDrawNum: number;

        /**
         * Decodes a LS2C_BackFlowDrawMap_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_BackFlowDrawMap_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_BackFlowDrawMap_Ack;
    }

    namespace LS2C_BackFlowDrawMap_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotEnough = 2
        }
    }

    /** Properties of a LS2C_ViewedBackFlowSkin_Ack. */
    interface ILS2C_ViewedBackFlowSkin_Ack {

        /** LS2C_ViewedBackFlowSkin_Ack code */
        code?: (Server2Client.LS2C_ViewedBackFlowSkin_Ack.AckCode|null);
    }

    /** Represents a LS2C_ViewedBackFlowSkin_Ack. */
    class LS2C_ViewedBackFlowSkin_Ack implements ILS2C_ViewedBackFlowSkin_Ack {

        /**
         * Constructs a new LS2C_ViewedBackFlowSkin_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ViewedBackFlowSkin_Ack);

        /** LS2C_ViewedBackFlowSkin_Ack code. */
        public code: Server2Client.LS2C_ViewedBackFlowSkin_Ack.AckCode;

        /**
         * Decodes a LS2C_ViewedBackFlowSkin_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ViewedBackFlowSkin_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ViewedBackFlowSkin_Ack;
    }

    namespace LS2C_ViewedBackFlowSkin_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotOpen = 2,
            AlreadyViewed = 3
        }
    }

    /** Properties of a PS2C_ViewedSpaceshipDoubleWeekNotify_Ack. */
    interface IPS2C_ViewedSpaceshipDoubleWeekNotify_Ack {

        /** PS2C_ViewedSpaceshipDoubleWeekNotify_Ack code */
        code?: (Server2Client.PS2C_ViewedSpaceshipDoubleWeekNotify_Ack.AckCode|null);
    }

    /** Represents a PS2C_ViewedSpaceshipDoubleWeekNotify_Ack. */
    class PS2C_ViewedSpaceshipDoubleWeekNotify_Ack implements IPS2C_ViewedSpaceshipDoubleWeekNotify_Ack {

        /**
         * Constructs a new PS2C_ViewedSpaceshipDoubleWeekNotify_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ViewedSpaceshipDoubleWeekNotify_Ack);

        /** PS2C_ViewedSpaceshipDoubleWeekNotify_Ack code. */
        public code: Server2Client.PS2C_ViewedSpaceshipDoubleWeekNotify_Ack.AckCode;

        /**
         * Decodes a PS2C_ViewedSpaceshipDoubleWeekNotify_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ViewedSpaceshipDoubleWeekNotify_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ViewedSpaceshipDoubleWeekNotify_Ack;
    }

    namespace PS2C_ViewedSpaceshipDoubleWeekNotify_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a PS2C_GetFreeCoin_Ack. */
    interface IPS2C_GetFreeCoin_Ack {

        /** PS2C_GetFreeCoin_Ack code */
        code?: (Server2Client.PS2C_GetFreeCoin_Ack.AckCode|null);

        /** PS2C_GetFreeCoin_Ack CoinCount */
        CoinCount?: (number|null);

        /** PS2C_GetFreeCoin_Ack AddCoinCount */
        AddCoinCount?: (number|null);
    }

    /** Represents a PS2C_GetFreeCoin_Ack. */
    class PS2C_GetFreeCoin_Ack implements IPS2C_GetFreeCoin_Ack {

        /**
         * Constructs a new PS2C_GetFreeCoin_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_GetFreeCoin_Ack);

        /** PS2C_GetFreeCoin_Ack code. */
        public code: Server2Client.PS2C_GetFreeCoin_Ack.AckCode;

        /** PS2C_GetFreeCoin_Ack CoinCount. */
        public CoinCount: number;

        /** PS2C_GetFreeCoin_Ack AddCoinCount. */
        public AddCoinCount: number;

        /**
         * Decodes a PS2C_GetFreeCoin_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_GetFreeCoin_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_GetFreeCoin_Ack;
    }

    namespace PS2C_GetFreeCoin_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyClaimed = 2
        }
    }

    /** Properties of a PlatformGiftInfoPb. */
    interface IPlatformGiftInfoPb {

        /** PlatformGiftInfoPb items */
        items?: (Server2Client.IItemInfo[]|null);

        /** PlatformGiftInfoPb title */
        title?: (string|null);

        /** PlatformGiftInfoPb giftId */
        giftId?: (string|null);

        /** PlatformGiftInfoPb giftItems */
        giftItems?: (Server2Client.IItemInfo[]|null);

        /** PlatformGiftInfoPb mailType */
        mailType?: (number|null);

        /** PlatformGiftInfoPb content */
        content?: (string|null);
    }

    /** Represents a PlatformGiftInfoPb. */
    class PlatformGiftInfoPb implements IPlatformGiftInfoPb {

        /**
         * Constructs a new PlatformGiftInfoPb.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPlatformGiftInfoPb);

        /** PlatformGiftInfoPb items. */
        public items: Server2Client.IItemInfo[];

        /** PlatformGiftInfoPb title. */
        public title: string;

        /** PlatformGiftInfoPb giftId. */
        public giftId: string;

        /** PlatformGiftInfoPb giftItems. */
        public giftItems: Server2Client.IItemInfo[];

        /** PlatformGiftInfoPb mailType. */
        public mailType: number;

        /** PlatformGiftInfoPb content. */
        public content: string;

        /**
         * Decodes a PlatformGiftInfoPb message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlatformGiftInfoPb
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PlatformGiftInfoPb;
    }

    /** Properties of a LS2C_CheckPassGameGift_Ack. */
    interface ILS2C_CheckPassGameGift_Ack {

        /** LS2C_CheckPassGameGift_Ack code */
        code?: (Server2Client.LS2C_CheckPassGameGift_Ack.AckCode|null);

        /** LS2C_CheckPassGameGift_Ack skuId */
        skuId?: (number|null);

        /** LS2C_CheckPassGameGift_Ack price */
        price?: (number|null);

        /** LS2C_CheckPassGameGift_Ack oldPrice */
        oldPrice?: (number|null);

        /** LS2C_CheckPassGameGift_Ack expireTime */
        expireTime?: (number|null);

        /** LS2C_CheckPassGameGift_Ack items */
        items?: (Server2Client.IItemInfo[]|null);

        /** LS2C_CheckPassGameGift_Ack platformGifts */
        platformGifts?: (Server2Client.IPlatformGiftInfoPb[]|null);

        /** LS2C_CheckPassGameGift_Ack skuType */
        skuType?: (number|null);
    }

    /** Represents a LS2C_CheckPassGameGift_Ack. */
    class LS2C_CheckPassGameGift_Ack implements ILS2C_CheckPassGameGift_Ack {

        /**
         * Constructs a new LS2C_CheckPassGameGift_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_CheckPassGameGift_Ack);

        /** LS2C_CheckPassGameGift_Ack code. */
        public code: Server2Client.LS2C_CheckPassGameGift_Ack.AckCode;

        /** LS2C_CheckPassGameGift_Ack skuId. */
        public skuId: number;

        /** LS2C_CheckPassGameGift_Ack price. */
        public price: number;

        /** LS2C_CheckPassGameGift_Ack oldPrice. */
        public oldPrice: number;

        /** LS2C_CheckPassGameGift_Ack expireTime. */
        public expireTime: number;

        /** LS2C_CheckPassGameGift_Ack items. */
        public items: Server2Client.IItemInfo[];

        /** LS2C_CheckPassGameGift_Ack platformGifts. */
        public platformGifts: Server2Client.IPlatformGiftInfoPb[];

        /** LS2C_CheckPassGameGift_Ack skuType. */
        public skuType: number;

        /**
         * Decodes a LS2C_CheckPassGameGift_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_CheckPassGameGift_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_CheckPassGameGift_Ack;
    }

    namespace LS2C_CheckPassGameGift_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoGift = 2
        }
    }

    /** Properties of a LS2C_GetChooseGiftList_Ack. */
    interface ILS2C_GetChooseGiftList_Ack {

        /** LS2C_GetChooseGiftList_Ack code */
        code?: (Server2Client.LS2C_GetChooseGiftList_Ack.AckCode|null);

        /** LS2C_GetChooseGiftList_Ack itemId */
        itemId?: (number|null);

        /** LS2C_GetChooseGiftList_Ack gifts */
        gifts?: (Server2Client.LS2C_GetChooseGiftList_Ack.IChooseGiftReward[]|null);

        /** LS2C_GetChooseGiftList_Ack canChooseCount */
        canChooseCount?: (number|null);
    }

    /** Represents a LS2C_GetChooseGiftList_Ack. */
    class LS2C_GetChooseGiftList_Ack implements ILS2C_GetChooseGiftList_Ack {

        /**
         * Constructs a new LS2C_GetChooseGiftList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetChooseGiftList_Ack);

        /** LS2C_GetChooseGiftList_Ack code. */
        public code: Server2Client.LS2C_GetChooseGiftList_Ack.AckCode;

        /** LS2C_GetChooseGiftList_Ack itemId. */
        public itemId: number;

        /** LS2C_GetChooseGiftList_Ack gifts. */
        public gifts: Server2Client.LS2C_GetChooseGiftList_Ack.IChooseGiftReward[];

        /** LS2C_GetChooseGiftList_Ack canChooseCount. */
        public canChooseCount: number;

        /**
         * Decodes a LS2C_GetChooseGiftList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetChooseGiftList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetChooseGiftList_Ack;
    }

    namespace LS2C_GetChooseGiftList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoGift = 2
        }

        /** Properties of a ChooseGiftReward. */
        interface IChooseGiftReward {

            /** ChooseGiftReward id */
            id?: (number|null);

            /** ChooseGiftReward items */
            items?: (Server2Client.IItemInfo[]|null);
        }

        /** Represents a ChooseGiftReward. */
        class ChooseGiftReward implements IChooseGiftReward {

            /**
             * Constructs a new ChooseGiftReward.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetChooseGiftList_Ack.IChooseGiftReward);

            /** ChooseGiftReward id. */
            public id: number;

            /** ChooseGiftReward items. */
            public items: Server2Client.IItemInfo[];

            /**
             * Decodes a ChooseGiftReward message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns ChooseGiftReward
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetChooseGiftList_Ack.ChooseGiftReward;
        }
    }

    /** Properties of a LS2C_ClaimChooseGift_Ack. */
    interface ILS2C_ClaimChooseGift_Ack {

        /** LS2C_ClaimChooseGift_Ack code */
        code?: (Server2Client.LS2C_ClaimChooseGift_Ack.AckCode|null);

        /** LS2C_ClaimChooseGift_Ack itemId */
        itemId?: (number|null);

        /** LS2C_ClaimChooseGift_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_ClaimChooseGift_Ack. */
    class LS2C_ClaimChooseGift_Ack implements ILS2C_ClaimChooseGift_Ack {

        /**
         * Constructs a new LS2C_ClaimChooseGift_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ClaimChooseGift_Ack);

        /** LS2C_ClaimChooseGift_Ack code. */
        public code: Server2Client.LS2C_ClaimChooseGift_Ack.AckCode;

        /** LS2C_ClaimChooseGift_Ack itemId. */
        public itemId: number;

        /** LS2C_ClaimChooseGift_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_ClaimChooseGift_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ClaimChooseGift_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ClaimChooseGift_Ack;
    }

    namespace LS2C_ClaimChooseGift_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoGift = 2
        }
    }

    /** Properties of a PS2C_ClaimKuaiShouSidebarAward_Ack. */
    interface IPS2C_ClaimKuaiShouSidebarAward_Ack {

        /** PS2C_ClaimKuaiShouSidebarAward_Ack code */
        code?: (Server2Client.PS2C_ClaimKuaiShouSidebarAward_Ack.AckCode|null);

        /** PS2C_ClaimKuaiShouSidebarAward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a PS2C_ClaimKuaiShouSidebarAward_Ack. */
    class PS2C_ClaimKuaiShouSidebarAward_Ack implements IPS2C_ClaimKuaiShouSidebarAward_Ack {

        /**
         * Constructs a new PS2C_ClaimKuaiShouSidebarAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IPS2C_ClaimKuaiShouSidebarAward_Ack);

        /** PS2C_ClaimKuaiShouSidebarAward_Ack code. */
        public code: Server2Client.PS2C_ClaimKuaiShouSidebarAward_Ack.AckCode;

        /** PS2C_ClaimKuaiShouSidebarAward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a PS2C_ClaimKuaiShouSidebarAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PS2C_ClaimKuaiShouSidebarAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.PS2C_ClaimKuaiShouSidebarAward_Ack;
    }

    namespace PS2C_ClaimKuaiShouSidebarAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1,
            AlreadyReceived = 2
        }
    }

    /** Properties of a SS2C_GetKuaiShouSidebarAward_Ack. */
    interface ISS2C_GetKuaiShouSidebarAward_Ack {

        /** SS2C_GetKuaiShouSidebarAward_Ack code */
        code?: (Server2Client.SS2C_GetKuaiShouSidebarAward_Ack.AckCode|null);

        /** SS2C_GetKuaiShouSidebarAward_Ack isReceived */
        isReceived?: (boolean|null);

        /** SS2C_GetKuaiShouSidebarAward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_GetKuaiShouSidebarAward_Ack. */
    class SS2C_GetKuaiShouSidebarAward_Ack implements ISS2C_GetKuaiShouSidebarAward_Ack {

        /**
         * Constructs a new SS2C_GetKuaiShouSidebarAward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetKuaiShouSidebarAward_Ack);

        /** SS2C_GetKuaiShouSidebarAward_Ack code. */
        public code: Server2Client.SS2C_GetKuaiShouSidebarAward_Ack.AckCode;

        /** SS2C_GetKuaiShouSidebarAward_Ack isReceived. */
        public isReceived: boolean;

        /** SS2C_GetKuaiShouSidebarAward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_GetKuaiShouSidebarAward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetKuaiShouSidebarAward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetKuaiShouSidebarAward_Ack;
    }

    namespace SS2C_GetKuaiShouSidebarAward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }
    }

    /** Properties of a LS2C_ThemeActivityInfo_Ack. */
    interface ILS2C_ThemeActivityInfo_Ack {

        /** LS2C_ThemeActivityInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_ThemeActivityInfo_Ack.AckCode|null);

        /** LS2C_ThemeActivityInfo_Ack passedCount */
        passedCount?: (number|null);

        /** LS2C_ThemeActivityInfo_Ack rewards */
        rewards?: (Server2Client.LS2C_ThemeActivityInfo_Ack.IThemeActivityReward[]|null);

        /** LS2C_ThemeActivityInfo_Ack isPassed */
        isPassed?: (boolean|null);

        /** LS2C_ThemeActivityInfo_Ack cakeNum */
        cakeNum?: (number|null);

        /** LS2C_ThemeActivityInfo_Ack canPlayCakeNewGuide */
        canPlayCakeNewGuide?: (boolean|null);
    }

    /** Represents a LS2C_ThemeActivityInfo_Ack. */
    class LS2C_ThemeActivityInfo_Ack implements ILS2C_ThemeActivityInfo_Ack {

        /**
         * Constructs a new LS2C_ThemeActivityInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ThemeActivityInfo_Ack);

        /** LS2C_ThemeActivityInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_ThemeActivityInfo_Ack.AckCode;

        /** LS2C_ThemeActivityInfo_Ack passedCount. */
        public passedCount: number;

        /** LS2C_ThemeActivityInfo_Ack rewards. */
        public rewards: Server2Client.LS2C_ThemeActivityInfo_Ack.IThemeActivityReward[];

        /** LS2C_ThemeActivityInfo_Ack isPassed. */
        public isPassed: boolean;

        /** LS2C_ThemeActivityInfo_Ack cakeNum. */
        public cakeNum: number;

        /** LS2C_ThemeActivityInfo_Ack canPlayCakeNewGuide. */
        public canPlayCakeNewGuide: boolean;

        /**
         * Decodes a LS2C_ThemeActivityInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ThemeActivityInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ThemeActivityInfo_Ack;
    }

    namespace LS2C_ThemeActivityInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Success = 0,
            Fail = 1
        }

        /** Properties of a ThemeActivityReward. */
        interface IThemeActivityReward {

            /** ThemeActivityReward id */
            id?: (number|null);

            /** ThemeActivityReward dropId */
            dropId?: (number|null);

            /** ThemeActivityReward isGot */
            isGot?: (boolean|null);

            /** ThemeActivityReward passCount */
            passCount?: (number|null);
        }

        /** Represents a ThemeActivityReward. */
        class ThemeActivityReward implements IThemeActivityReward {

            /**
             * Constructs a new ThemeActivityReward.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_ThemeActivityInfo_Ack.IThemeActivityReward);

            /** ThemeActivityReward id. */
            public id: number;

            /** ThemeActivityReward dropId. */
            public dropId: number;

            /** ThemeActivityReward isGot. */
            public isGot: boolean;

            /** ThemeActivityReward passCount. */
            public passCount: number;

            /**
             * Decodes a ThemeActivityReward message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns ThemeActivityReward
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ThemeActivityInfo_Ack.ThemeActivityReward;
        }
    }

    /** Properties of a LS2C_SyncThemeActivityPlayer_Ack. */
    interface ILS2C_SyncThemeActivityPlayer_Ack {

        /** LS2C_SyncThemeActivityPlayer_Ack ackCode */
        ackCode?: (Server2Client.LS2C_SyncThemeActivityPlayer_Ack.AckCode|null);

        /** LS2C_SyncThemeActivityPlayer_Ack players */
        players?: (Server2Client.ILitePlayerInfo[]|null);
    }

    /** Represents a LS2C_SyncThemeActivityPlayer_Ack. */
    class LS2C_SyncThemeActivityPlayer_Ack implements ILS2C_SyncThemeActivityPlayer_Ack {

        /**
         * Constructs a new LS2C_SyncThemeActivityPlayer_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SyncThemeActivityPlayer_Ack);

        /** LS2C_SyncThemeActivityPlayer_Ack ackCode. */
        public ackCode: Server2Client.LS2C_SyncThemeActivityPlayer_Ack.AckCode;

        /** LS2C_SyncThemeActivityPlayer_Ack players. */
        public players: Server2Client.ILitePlayerInfo[];

        /**
         * Decodes a LS2C_SyncThemeActivityPlayer_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SyncThemeActivityPlayer_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SyncThemeActivityPlayer_Ack;
    }

    namespace LS2C_SyncThemeActivityPlayer_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetThemeActivityReward_Ack. */
    interface ILS2C_GetThemeActivityReward_Ack {

        /** LS2C_GetThemeActivityReward_Ack ackCode */
        ackCode?: (Server2Client.LS2C_GetThemeActivityReward_Ack.AckCode|null);

        /** LS2C_GetThemeActivityReward_Ack item */
        item?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetThemeActivityReward_Ack. */
    class LS2C_GetThemeActivityReward_Ack implements ILS2C_GetThemeActivityReward_Ack {

        /**
         * Constructs a new LS2C_GetThemeActivityReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetThemeActivityReward_Ack);

        /** LS2C_GetThemeActivityReward_Ack ackCode. */
        public ackCode: Server2Client.LS2C_GetThemeActivityReward_Ack.AckCode;

        /** LS2C_GetThemeActivityReward_Ack item. */
        public item: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetThemeActivityReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetThemeActivityReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetThemeActivityReward_Ack;
    }

    namespace LS2C_GetThemeActivityReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetLoginLotteryActivityInfo_Ack. */
    interface ILS2C_GetLoginLotteryActivityInfo_Ack {

        /** LS2C_GetLoginLotteryActivityInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_GetLoginLotteryActivityInfo_Ack.AckCode|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack loginDays */
        loginDays?: (number[]|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack ticketNum */
        ticketNum?: (number|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack IsWinner */
        IsWinner?: (boolean|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack today */
        today?: (number|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack newInviteTickets */
        newInviteTickets?: (string[]|null);

        /** LS2C_GetLoginLotteryActivityInfo_Ack ticketPageSize */
        ticketPageSize?: (number|null);
    }

    /** Represents a LS2C_GetLoginLotteryActivityInfo_Ack. */
    class LS2C_GetLoginLotteryActivityInfo_Ack implements ILS2C_GetLoginLotteryActivityInfo_Ack {

        /**
         * Constructs a new LS2C_GetLoginLotteryActivityInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetLoginLotteryActivityInfo_Ack);

        /** LS2C_GetLoginLotteryActivityInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_GetLoginLotteryActivityInfo_Ack.AckCode;

        /** LS2C_GetLoginLotteryActivityInfo_Ack loginDays. */
        public loginDays: number[];

        /** LS2C_GetLoginLotteryActivityInfo_Ack ticketNum. */
        public ticketNum: number;

        /** LS2C_GetLoginLotteryActivityInfo_Ack IsWinner. */
        public IsWinner: boolean;

        /** LS2C_GetLoginLotteryActivityInfo_Ack today. */
        public today: number;

        /** LS2C_GetLoginLotteryActivityInfo_Ack newInviteTickets. */
        public newInviteTickets: string[];

        /** LS2C_GetLoginLotteryActivityInfo_Ack ticketPageSize. */
        public ticketPageSize: number;

        /**
         * Decodes a LS2C_GetLoginLotteryActivityInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetLoginLotteryActivityInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetLoginLotteryActivityInfo_Ack;
    }

    namespace LS2C_GetLoginLotteryActivityInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_LoginLotteryActivityLogin_Ack. */
    interface ILS2C_LoginLotteryActivityLogin_Ack {

        /** LS2C_LoginLotteryActivityLogin_Ack ackCode */
        ackCode?: (Server2Client.LS2C_LoginLotteryActivityLogin_Ack.AckCode|null);

        /** LS2C_LoginLotteryActivityLogin_Ack loginDays */
        loginDays?: (number[]|null);

        /** LS2C_LoginLotteryActivityLogin_Ack todayIndex */
        todayIndex?: (number|null);

        /** LS2C_LoginLotteryActivityLogin_Ack serialNo */
        serialNo?: (string|null);
    }

    /** Represents a LS2C_LoginLotteryActivityLogin_Ack. */
    class LS2C_LoginLotteryActivityLogin_Ack implements ILS2C_LoginLotteryActivityLogin_Ack {

        /**
         * Constructs a new LS2C_LoginLotteryActivityLogin_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_LoginLotteryActivityLogin_Ack);

        /** LS2C_LoginLotteryActivityLogin_Ack ackCode. */
        public ackCode: Server2Client.LS2C_LoginLotteryActivityLogin_Ack.AckCode;

        /** LS2C_LoginLotteryActivityLogin_Ack loginDays. */
        public loginDays: number[];

        /** LS2C_LoginLotteryActivityLogin_Ack todayIndex. */
        public todayIndex: number;

        /** LS2C_LoginLotteryActivityLogin_Ack serialNo. */
        public serialNo: string;

        /**
         * Decodes a LS2C_LoginLotteryActivityLogin_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_LoginLotteryActivityLogin_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_LoginLotteryActivityLogin_Ack;
    }

    namespace LS2C_LoginLotteryActivityLogin_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_SaveLoginLotteryActivityWinnerInfo_Ack. */
    interface ILS2C_SaveLoginLotteryActivityWinnerInfo_Ack {

        /** LS2C_SaveLoginLotteryActivityWinnerInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_SaveLoginLotteryActivityWinnerInfo_Ack.AckCode|null);
    }

    /** Represents a LS2C_SaveLoginLotteryActivityWinnerInfo_Ack. */
    class LS2C_SaveLoginLotteryActivityWinnerInfo_Ack implements ILS2C_SaveLoginLotteryActivityWinnerInfo_Ack {

        /**
         * Constructs a new LS2C_SaveLoginLotteryActivityWinnerInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SaveLoginLotteryActivityWinnerInfo_Ack);

        /** LS2C_SaveLoginLotteryActivityWinnerInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_SaveLoginLotteryActivityWinnerInfo_Ack.AckCode;

        /**
         * Decodes a LS2C_SaveLoginLotteryActivityWinnerInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SaveLoginLotteryActivityWinnerInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SaveLoginLotteryActivityWinnerInfo_Ack;
    }

    namespace LS2C_SaveLoginLotteryActivityWinnerInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NotWinner = 2
        }
    }

    /** Properties of a LS2C_LotteryActivityTickets_Ack. */
    interface ILS2C_LotteryActivityTickets_Ack {

        /** LS2C_LotteryActivityTickets_Ack ackCode */
        ackCode?: (Server2Client.LS2C_LotteryActivityTickets_Ack.AckCode|null);

        /** LS2C_LotteryActivityTickets_Ack tickets */
        tickets?: (Server2Client.LS2C_LotteryActivityTickets_Ack.ILotteryTicket[]|null);
    }

    /** Represents a LS2C_LotteryActivityTickets_Ack. */
    class LS2C_LotteryActivityTickets_Ack implements ILS2C_LotteryActivityTickets_Ack {

        /**
         * Constructs a new LS2C_LotteryActivityTickets_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_LotteryActivityTickets_Ack);

        /** LS2C_LotteryActivityTickets_Ack ackCode. */
        public ackCode: Server2Client.LS2C_LotteryActivityTickets_Ack.AckCode;

        /** LS2C_LotteryActivityTickets_Ack tickets. */
        public tickets: Server2Client.LS2C_LotteryActivityTickets_Ack.ILotteryTicket[];

        /**
         * Decodes a LS2C_LotteryActivityTickets_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_LotteryActivityTickets_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_LotteryActivityTickets_Ack;
    }

    namespace LS2C_LotteryActivityTickets_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a LotteryTicket. */
        interface ILotteryTicket {

            /** LotteryTicket serialNo */
            serialNo?: (string|null);

            /** LotteryTicket source */
            source?: (number|null);

            /** LotteryTicket inviteAvatar */
            inviteAvatar?: (string|null);

            /** LotteryTicket inviteName */
            inviteName?: (string|null);
        }

        /** Represents a LotteryTicket. */
        class LotteryTicket implements ILotteryTicket {

            /**
             * Constructs a new LotteryTicket.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_LotteryActivityTickets_Ack.ILotteryTicket);

            /** LotteryTicket serialNo. */
            public serialNo: string;

            /** LotteryTicket source. */
            public source: number;

            /** LotteryTicket inviteAvatar. */
            public inviteAvatar: string;

            /** LotteryTicket inviteName. */
            public inviteName: string;

            /**
             * Decodes a LotteryTicket message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns LotteryTicket
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_LotteryActivityTickets_Ack.LotteryTicket;
        }
    }

    /** Properties of a LS2C_LotteryActivityWinnerInfo_Ack. */
    interface ILS2C_LotteryActivityWinnerInfo_Ack {

        /** LS2C_LotteryActivityWinnerInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.AckCode|null);

        /** LS2C_LotteryActivityWinnerInfo_Ack winnerInfo */
        winnerInfo?: (Server2Client.ILitePlayerInfo|null);

        /** LS2C_LotteryActivityWinnerInfo_Ack winnerDetailInfo */
        winnerDetailInfo?: (Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.IWinnerDetailInfo|null);

        /** LS2C_LotteryActivityWinnerInfo_Ack isWinner */
        isWinner?: (boolean|null);
    }

    /** Represents a LS2C_LotteryActivityWinnerInfo_Ack. */
    class LS2C_LotteryActivityWinnerInfo_Ack implements ILS2C_LotteryActivityWinnerInfo_Ack {

        /**
         * Constructs a new LS2C_LotteryActivityWinnerInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_LotteryActivityWinnerInfo_Ack);

        /** LS2C_LotteryActivityWinnerInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.AckCode;

        /** LS2C_LotteryActivityWinnerInfo_Ack winnerInfo. */
        public winnerInfo?: (Server2Client.ILitePlayerInfo|null);

        /** LS2C_LotteryActivityWinnerInfo_Ack winnerDetailInfo. */
        public winnerDetailInfo?: (Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.IWinnerDetailInfo|null);

        /** LS2C_LotteryActivityWinnerInfo_Ack isWinner. */
        public isWinner: boolean;

        /**
         * Decodes a LS2C_LotteryActivityWinnerInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_LotteryActivityWinnerInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_LotteryActivityWinnerInfo_Ack;
    }

    namespace LS2C_LotteryActivityWinnerInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            PickingWinner = 2
        }

        /** Properties of a WinnerDetailInfo. */
        interface IWinnerDetailInfo {

            /** WinnerDetailInfo name */
            name?: (string|null);

            /** WinnerDetailInfo iDNo */
            iDNo?: (string|null);

            /** WinnerDetailInfo phone */
            phone?: (string|null);
        }

        /** Represents a WinnerDetailInfo. */
        class WinnerDetailInfo implements IWinnerDetailInfo {

            /**
             * Constructs a new WinnerDetailInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.IWinnerDetailInfo);

            /** WinnerDetailInfo name. */
            public name: string;

            /** WinnerDetailInfo iDNo. */
            public iDNo: string;

            /** WinnerDetailInfo phone. */
            public phone: string;

            /**
             * Decodes a WinnerDetailInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns WinnerDetailInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_LotteryActivityWinnerInfo_Ack.WinnerDetailInfo;
        }
    }

    /** Properties of a LS2C_UaWeekCardAd_Ack. */
    interface ILS2C_UaWeekCardAd_Ack {

        /** LS2C_UaWeekCardAd_Ack ackCode */
        ackCode?: (Server2Client.LS2C_UaWeekCardAd_Ack.AckCode|null);

        /** LS2C_UaWeekCardAd_Ack canBuy */
        canBuy?: (boolean|null);

        /** LS2C_UaWeekCardAd_Ack isViewed */
        isViewed?: (boolean|null);

        /** LS2C_UaWeekCardAd_Ack skuId */
        skuId?: (number|null);

        /** LS2C_UaWeekCardAd_Ack expireBuyTime */
        expireBuyTime?: (number|null);
    }

    /** Represents a LS2C_UaWeekCardAd_Ack. */
    class LS2C_UaWeekCardAd_Ack implements ILS2C_UaWeekCardAd_Ack {

        /**
         * Constructs a new LS2C_UaWeekCardAd_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UaWeekCardAd_Ack);

        /** LS2C_UaWeekCardAd_Ack ackCode. */
        public ackCode: Server2Client.LS2C_UaWeekCardAd_Ack.AckCode;

        /** LS2C_UaWeekCardAd_Ack canBuy. */
        public canBuy: boolean;

        /** LS2C_UaWeekCardAd_Ack isViewed. */
        public isViewed: boolean;

        /** LS2C_UaWeekCardAd_Ack skuId. */
        public skuId: number;

        /** LS2C_UaWeekCardAd_Ack expireBuyTime. */
        public expireBuyTime: number;

        /**
         * Decodes a LS2C_UaWeekCardAd_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UaWeekCardAd_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UaWeekCardAd_Ack;
    }

    namespace LS2C_UaWeekCardAd_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_UaWeekCardInfo_Ack. */
    interface ILS2C_UaWeekCardInfo_Ack {

        /** LS2C_UaWeekCardInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_UaWeekCardInfo_Ack.AckCode|null);

        /** LS2C_UaWeekCardInfo_Ack canBuy */
        canBuy?: (boolean|null);

        /** LS2C_UaWeekCardInfo_Ack isViewed */
        isViewed?: (boolean|null);

        /** LS2C_UaWeekCardInfo_Ack skuId */
        skuId?: (number|null);

        /** LS2C_UaWeekCardInfo_Ack expireBuyTime */
        expireBuyTime?: (number|null);
    }

    /** Represents a LS2C_UaWeekCardInfo_Ack. */
    class LS2C_UaWeekCardInfo_Ack implements ILS2C_UaWeekCardInfo_Ack {

        /**
         * Constructs a new LS2C_UaWeekCardInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UaWeekCardInfo_Ack);

        /** LS2C_UaWeekCardInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_UaWeekCardInfo_Ack.AckCode;

        /** LS2C_UaWeekCardInfo_Ack canBuy. */
        public canBuy: boolean;

        /** LS2C_UaWeekCardInfo_Ack isViewed. */
        public isViewed: boolean;

        /** LS2C_UaWeekCardInfo_Ack skuId. */
        public skuId: number;

        /** LS2C_UaWeekCardInfo_Ack expireBuyTime. */
        public expireBuyTime: number;

        /**
         * Decodes a LS2C_UaWeekCardInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UaWeekCardInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UaWeekCardInfo_Ack;
    }

    namespace LS2C_UaWeekCardInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_UaWeekCardView_Ack. */
    interface ILS2C_UaWeekCardView_Ack {

        /** LS2C_UaWeekCardView_Ack ackCode */
        ackCode?: (Server2Client.LS2C_UaWeekCardView_Ack.AckCode|null);
    }

    /** Represents a LS2C_UaWeekCardView_Ack. */
    class LS2C_UaWeekCardView_Ack implements ILS2C_UaWeekCardView_Ack {

        /**
         * Constructs a new LS2C_UaWeekCardView_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UaWeekCardView_Ack);

        /** LS2C_UaWeekCardView_Ack ackCode. */
        public ackCode: Server2Client.LS2C_UaWeekCardView_Ack.AckCode;

        /**
         * Decodes a LS2C_UaWeekCardView_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UaWeekCardView_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UaWeekCardView_Ack;
    }

    namespace LS2C_UaWeekCardView_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a ShearingBlock. */
    interface IShearingBlock {

        /** ShearingBlock isSheared */
        isSheared?: (boolean|null);
    }

    /** Represents a ShearingBlock. */
    class ShearingBlock implements IShearingBlock {

        /**
         * Constructs a new ShearingBlock.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IShearingBlock);

        /** ShearingBlock isSheared. */
        public isSheared: boolean;

        /**
         * Decodes a ShearingBlock message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ShearingBlock
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ShearingBlock;
    }

    /** Properties of a ShearingItem. */
    interface IShearingItem {

        /** ShearingItem itemId */
        itemId?: (number|null);

        /** ShearingItem itemType */
        itemType?: (number|null);

        /** ShearingItem itemDirection */
        itemDirection?: (number|null);

        /** ShearingItem blockIds */
        blockIds?: (number[]|null);

        /** ShearingItem isGot */
        isGot?: (boolean|null);
    }

    /** Represents a ShearingItem. */
    class ShearingItem implements IShearingItem {

        /**
         * Constructs a new ShearingItem.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IShearingItem);

        /** ShearingItem itemId. */
        public itemId: number;

        /** ShearingItem itemType. */
        public itemType: number;

        /** ShearingItem itemDirection. */
        public itemDirection: number;

        /** ShearingItem blockIds. */
        public blockIds: number[];

        /** ShearingItem isGot. */
        public isGot: boolean;

        /**
         * Decodes a ShearingItem message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ShearingItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ShearingItem;
    }

    /** Properties of a ShearingSheep. */
    interface IShearingSheep {

        /** ShearingSheep index */
        index?: (number|null);

        /** ShearingSheep blocks */
        blocks?: (Server2Client.IShearingBlock[]|null);

        /** ShearingSheep items */
        items?: (Server2Client.IShearingItem[]|null);
    }

    /** Represents a ShearingSheep. */
    class ShearingSheep implements IShearingSheep {

        /**
         * Constructs a new ShearingSheep.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IShearingSheep);

        /** ShearingSheep index. */
        public index: number;

        /** ShearingSheep blocks. */
        public blocks: Server2Client.IShearingBlock[];

        /** ShearingSheep items. */
        public items: Server2Client.IShearingItem[];

        /**
         * Decodes a ShearingSheep message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ShearingSheep
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ShearingSheep;
    }

    /** Properties of a ShearingActivityReward. */
    interface IShearingActivityReward {

        /** ShearingActivityReward item */
        item?: (Server2Client.IShearingItem|null);

        /** ShearingActivityReward isGot */
        isGot?: (boolean|null);
    }

    /** Represents a ShearingActivityReward. */
    class ShearingActivityReward implements IShearingActivityReward {

        /**
         * Constructs a new ShearingActivityReward.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IShearingActivityReward);

        /** ShearingActivityReward item. */
        public item?: (Server2Client.IShearingItem|null);

        /** ShearingActivityReward isGot. */
        public isGot: boolean;

        /**
         * Decodes a ShearingActivityReward message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ShearingActivityReward
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.ShearingActivityReward;
    }

    /** Properties of a LS2C_GetShearingActivityInfo_Ack. */
    interface ILS2C_GetShearingActivityInfo_Ack {

        /** LS2C_GetShearingActivityInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_GetShearingActivityInfo_Ack.AckCode|null);

        /** LS2C_GetShearingActivityInfo_Ack currentLevel */
        currentLevel?: (number|null);

        /** LS2C_GetShearingActivityInfo_Ack scissorsNum */
        scissorsNum?: (number|null);

        /** LS2C_GetShearingActivityInfo_Ack skuId */
        skuId?: (number|null);

        /** LS2C_GetShearingActivityInfo_Ack maxLevel */
        maxLevel?: (number|null);

        /** LS2C_GetShearingActivityInfo_Ack rewards */
        rewards?: (Server2Client.IShearingActivityReward[]|null);

        /** LS2C_GetShearingActivityInfo_Ack sheepList */
        sheepList?: (Server2Client.IShearingSheep[]|null);
    }

    /** Represents a LS2C_GetShearingActivityInfo_Ack. */
    class LS2C_GetShearingActivityInfo_Ack implements ILS2C_GetShearingActivityInfo_Ack {

        /**
         * Constructs a new LS2C_GetShearingActivityInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetShearingActivityInfo_Ack);

        /** LS2C_GetShearingActivityInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_GetShearingActivityInfo_Ack.AckCode;

        /** LS2C_GetShearingActivityInfo_Ack currentLevel. */
        public currentLevel: number;

        /** LS2C_GetShearingActivityInfo_Ack scissorsNum. */
        public scissorsNum: number;

        /** LS2C_GetShearingActivityInfo_Ack skuId. */
        public skuId: number;

        /** LS2C_GetShearingActivityInfo_Ack maxLevel. */
        public maxLevel: number;

        /** LS2C_GetShearingActivityInfo_Ack rewards. */
        public rewards: Server2Client.IShearingActivityReward[];

        /** LS2C_GetShearingActivityInfo_Ack sheepList. */
        public sheepList: Server2Client.IShearingSheep[];

        /**
         * Decodes a LS2C_GetShearingActivityInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetShearingActivityInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetShearingActivityInfo_Ack;
    }

    namespace LS2C_GetShearingActivityInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_Shearing_Ack. */
    interface ILS2C_Shearing_Ack {

        /** LS2C_Shearing_Ack ackCode */
        ackCode?: (Server2Client.LS2C_Shearing_Ack.AckCode|null);

        /** LS2C_Shearing_Ack index */
        index?: (number|null);

        /** LS2C_Shearing_Ack blockId */
        blockId?: (number|null);

        /** LS2C_Shearing_Ack sheep */
        sheep?: (Server2Client.IShearingSheep|null);

        /** LS2C_Shearing_Ack rewards */
        rewards?: (Server2Client.IShearingActivityReward[]|null);

        /** LS2C_Shearing_Ack realRewards */
        realRewards?: (Server2Client.IItemInfo[]|null);

        /** LS2C_Shearing_Ack redPack */
        redPack?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_Shearing_Ack. */
    class LS2C_Shearing_Ack implements ILS2C_Shearing_Ack {

        /**
         * Constructs a new LS2C_Shearing_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_Shearing_Ack);

        /** LS2C_Shearing_Ack ackCode. */
        public ackCode: Server2Client.LS2C_Shearing_Ack.AckCode;

        /** LS2C_Shearing_Ack index. */
        public index: number;

        /** LS2C_Shearing_Ack blockId. */
        public blockId: number;

        /** LS2C_Shearing_Ack sheep. */
        public sheep?: (Server2Client.IShearingSheep|null);

        /** LS2C_Shearing_Ack rewards. */
        public rewards: Server2Client.IShearingActivityReward[];

        /** LS2C_Shearing_Ack realRewards. */
        public realRewards: Server2Client.IItemInfo[];

        /** LS2C_Shearing_Ack redPack. */
        public redPack: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_Shearing_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_Shearing_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_Shearing_Ack;
    }

    namespace LS2C_Shearing_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a SS2C_QQInviteReward_Ack. */
    interface ISS2C_QQInviteReward_Ack {

        /** SS2C_QQInviteReward_Ack ackCode */
        ackCode?: (Server2Client.SS2C_QQInviteReward_Ack.AckCode|null);

        /** SS2C_QQInviteReward_Ack rewards */
        rewards?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a SS2C_QQInviteReward_Ack. */
    class SS2C_QQInviteReward_Ack implements ISS2C_QQInviteReward_Ack {

        /**
         * Constructs a new SS2C_QQInviteReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_QQInviteReward_Ack);

        /** SS2C_QQInviteReward_Ack ackCode. */
        public ackCode: Server2Client.SS2C_QQInviteReward_Ack.AckCode;

        /** SS2C_QQInviteReward_Ack rewards. */
        public rewards: Server2Client.IItemInfo[];

        /**
         * Decodes a SS2C_QQInviteReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_QQInviteReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_QQInviteReward_Ack;
    }

    namespace SS2C_QQInviteReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Repeated = 2
        }
    }

    /** Properties of a LS2C_UnlockBlockList_Ack. */
    interface ILS2C_UnlockBlockList_Ack {

        /** LS2C_UnlockBlockList_Ack ackCode */
        ackCode?: (Server2Client.LS2C_UnlockBlockList_Ack.AckCode|null);

        /** LS2C_UnlockBlockList_Ack maxBlocks */
        maxBlocks?: (number|null);

        /** LS2C_UnlockBlockList_Ack blockIds */
        blockIds?: (Uint8Array|null);
    }

    /** Represents a LS2C_UnlockBlockList_Ack. */
    class LS2C_UnlockBlockList_Ack implements ILS2C_UnlockBlockList_Ack {

        /**
         * Constructs a new LS2C_UnlockBlockList_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_UnlockBlockList_Ack);

        /** LS2C_UnlockBlockList_Ack ackCode. */
        public ackCode: Server2Client.LS2C_UnlockBlockList_Ack.AckCode;

        /** LS2C_UnlockBlockList_Ack maxBlocks. */
        public maxBlocks: number;

        /** LS2C_UnlockBlockList_Ack blockIds. */
        public blockIds: Uint8Array;

        /**
         * Decodes a LS2C_UnlockBlockList_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_UnlockBlockList_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_UnlockBlockList_Ack;
    }

    namespace LS2C_UnlockBlockList_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a BellRewardInfo. */
    interface IBellRewardInfo {

        /** BellRewardInfo id */
        id?: (number|null);

        /** BellRewardInfo bellNum */
        bellNum?: (number|null);

        /** BellRewardInfo isGot */
        isGot?: (boolean|null);

        /** BellRewardInfo items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a BellRewardInfo. */
    class BellRewardInfo implements IBellRewardInfo {

        /**
         * Constructs a new BellRewardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.IBellRewardInfo);

        /** BellRewardInfo id. */
        public id: number;

        /** BellRewardInfo bellNum. */
        public bellNum: number;

        /** BellRewardInfo isGot. */
        public isGot: boolean;

        /** BellRewardInfo items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a BellRewardInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns BellRewardInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.BellRewardInfo;
    }

    /** Properties of a LS2C_GetBellRewardInfo_Ack. */
    interface ILS2C_GetBellRewardInfo_Ack {

        /** LS2C_GetBellRewardInfo_Ack ackCode */
        ackCode?: (Server2Client.LS2C_GetBellRewardInfo_Ack.AckCode|null);

        /** LS2C_GetBellRewardInfo_Ack bells */
        bells?: (number|null);

        /** LS2C_GetBellRewardInfo_Ack isViewed */
        isViewed?: (boolean|null);

        /** LS2C_GetBellRewardInfo_Ack rewards */
        rewards?: (Server2Client.IBellRewardInfo[]|null);
    }

    /** Represents a LS2C_GetBellRewardInfo_Ack. */
    class LS2C_GetBellRewardInfo_Ack implements ILS2C_GetBellRewardInfo_Ack {

        /**
         * Constructs a new LS2C_GetBellRewardInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetBellRewardInfo_Ack);

        /** LS2C_GetBellRewardInfo_Ack ackCode. */
        public ackCode: Server2Client.LS2C_GetBellRewardInfo_Ack.AckCode;

        /** LS2C_GetBellRewardInfo_Ack bells. */
        public bells: number;

        /** LS2C_GetBellRewardInfo_Ack isViewed. */
        public isViewed: boolean;

        /** LS2C_GetBellRewardInfo_Ack rewards. */
        public rewards: Server2Client.IBellRewardInfo[];

        /**
         * Decodes a LS2C_GetBellRewardInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetBellRewardInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBellRewardInfo_Ack;
    }

    namespace LS2C_GetBellRewardInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }
    }

    /** Properties of a LS2C_GetBellReward_Ack. */
    interface ILS2C_GetBellReward_Ack {

        /** LS2C_GetBellReward_Ack ackCode */
        ackCode?: (Server2Client.LS2C_GetBellReward_Ack.AckCode|null);

        /** LS2C_GetBellReward_Ack bells */
        bells?: (number|null);

        /** LS2C_GetBellReward_Ack rewards */
        rewards?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_GetBellReward_Ack. */
    class LS2C_GetBellReward_Ack implements ILS2C_GetBellReward_Ack {

        /**
         * Constructs a new LS2C_GetBellReward_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetBellReward_Ack);

        /** LS2C_GetBellReward_Ack ackCode. */
        public ackCode: Server2Client.LS2C_GetBellReward_Ack.AckCode;

        /** LS2C_GetBellReward_Ack bells. */
        public bells: number;

        /** LS2C_GetBellReward_Ack rewards. */
        public rewards: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_GetBellReward_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetBellReward_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetBellReward_Ack;
    }

    namespace LS2C_GetBellReward_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            Repeated = 2
        }
    }

    /** Properties of a LS2C_GetPostcardInfoAck. */
    interface ILS2C_GetPostcardInfoAck {

        /** LS2C_GetPostcardInfoAck code */
        code?: (Server2Client.LS2C_GetPostcardInfoAck.AckCode|null);

        /** LS2C_GetPostcardInfoAck cardList */
        cardList?: (Server2Client.LS2C_GetPostcardInfoAck.IPostcard[]|null);

        /** LS2C_GetPostcardInfoAck exchangedCardBagList */
        exchangedCardBagList?: (Server2Client.LS2C_GetPostcardInfoAck.IexchangedCardBag[]|null);

        /** LS2C_GetPostcardInfoAck receivedCount */
        receivedCount?: (number|null);

        /** LS2C_GetPostcardInfoAck sentCount */
        sentCount?: (number|null);

        /** LS2C_GetPostcardInfoAck starsNum */
        starsNum?: (number|null);

        /** LS2C_GetPostcardInfoAck bellNum */
        bellNum?: (number|null);

        /** LS2C_GetPostcardInfoAck moveBlockStatus */
        moveBlockStatus?: (number|null);

        /** LS2C_GetPostcardInfoAck stackCardStatus */
        stackCardStatus?: (number|null);

        /** LS2C_GetPostcardInfoAck worldGameStatus */
        worldGameStatus?: (number|null);

        /** LS2C_GetPostcardInfoAck config */
        config?: (Server2Client.LS2C_GetPostcardInfoAck.IConfig|null);
    }

    /** Represents a LS2C_GetPostcardInfoAck. */
    class LS2C_GetPostcardInfoAck implements ILS2C_GetPostcardInfoAck {

        /**
         * Constructs a new LS2C_GetPostcardInfoAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetPostcardInfoAck);

        /** LS2C_GetPostcardInfoAck code. */
        public code: Server2Client.LS2C_GetPostcardInfoAck.AckCode;

        /** LS2C_GetPostcardInfoAck cardList. */
        public cardList: Server2Client.LS2C_GetPostcardInfoAck.IPostcard[];

        /** LS2C_GetPostcardInfoAck exchangedCardBagList. */
        public exchangedCardBagList: Server2Client.LS2C_GetPostcardInfoAck.IexchangedCardBag[];

        /** LS2C_GetPostcardInfoAck receivedCount. */
        public receivedCount: number;

        /** LS2C_GetPostcardInfoAck sentCount. */
        public sentCount: number;

        /** LS2C_GetPostcardInfoAck starsNum. */
        public starsNum: number;

        /** LS2C_GetPostcardInfoAck bellNum. */
        public bellNum: number;

        /** LS2C_GetPostcardInfoAck moveBlockStatus. */
        public moveBlockStatus: number;

        /** LS2C_GetPostcardInfoAck stackCardStatus. */
        public stackCardStatus: number;

        /** LS2C_GetPostcardInfoAck worldGameStatus. */
        public worldGameStatus: number;

        /** LS2C_GetPostcardInfoAck config. */
        public config?: (Server2Client.LS2C_GetPostcardInfoAck.IConfig|null);

        /**
         * Decodes a LS2C_GetPostcardInfoAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetPostcardInfoAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardInfoAck;
    }

    namespace LS2C_GetPostcardInfoAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a Postcard. */
        interface IPostcard {

            /** Postcard id */
            id?: (number|null);

            /** Postcard num */
            num?: (number|null);
        }

        /** Represents a Postcard. */
        class Postcard implements IPostcard {

            /**
             * Constructs a new Postcard.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetPostcardInfoAck.IPostcard);

            /** Postcard id. */
            public id: number;

            /** Postcard num. */
            public num: number;

            /**
             * Decodes a Postcard message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns Postcard
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardInfoAck.Postcard;
        }

        /** Properties of an exchangedCardBag. */
        interface IexchangedCardBag {

            /** exchangedCardBag id */
            id?: (number|null);

            /** exchangedCardBag skin */
            skin?: (number|null);
        }

        /** Represents an exchangedCardBag. */
        class exchangedCardBag implements IexchangedCardBag {

            /**
             * Constructs a new exchangedCardBag.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetPostcardInfoAck.IexchangedCardBag);

            /** exchangedCardBag id. */
            public id: number;

            /** exchangedCardBag skin. */
            public skin: number;

            /**
             * Decodes an exchangedCardBag message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns exchangedCardBag
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardInfoAck.exchangedCardBag;
        }

        /** Properties of a Config. */
        interface IConfig {

            /** Config maxReceiveCount */
            maxReceiveCount?: (number|null);

            /** Config maxSendCount */
            maxSendCount?: (number|null);
        }

        /** Represents a Config. */
        class Config implements IConfig {

            /**
             * Constructs a new Config.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetPostcardInfoAck.IConfig);

            /** Config maxReceiveCount. */
            public maxReceiveCount: number;

            /** Config maxSendCount. */
            public maxSendCount: number;

            /**
             * Decodes a Config message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns Config
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardInfoAck.Config;
        }
    }

    /** Properties of a LS2C_SendPostcardAck. */
    interface ILS2C_SendPostcardAck {

        /** LS2C_SendPostcardAck code */
        code?: (Server2Client.LS2C_SendPostcardAck.AckCode|null);
    }

    /** Represents a LS2C_SendPostcardAck. */
    class LS2C_SendPostcardAck implements ILS2C_SendPostcardAck {

        /**
         * Constructs a new LS2C_SendPostcardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_SendPostcardAck);

        /** LS2C_SendPostcardAck code. */
        public code: Server2Client.LS2C_SendPostcardAck.AckCode;

        /**
         * Decodes a LS2C_SendPostcardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_SendPostcardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_SendPostcardAck;
    }

    namespace LS2C_SendPostcardAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            LessCard = 2,
            TargetLimit = 3,
            SendCountLimit = 4,
            NoActivity = 5
        }
    }

    /** Properties of a LS2C_GetPostcardGiftListAck. */
    interface ILS2C_GetPostcardGiftListAck {

        /** LS2C_GetPostcardGiftListAck code */
        code?: (Server2Client.LS2C_GetPostcardGiftListAck.AckCode|null);

        /** LS2C_GetPostcardGiftListAck giftList */
        giftList?: (Server2Client.LS2C_GetPostcardGiftListAck.IGiftData[]|null);
    }

    /** Represents a LS2C_GetPostcardGiftListAck. */
    class LS2C_GetPostcardGiftListAck implements ILS2C_GetPostcardGiftListAck {

        /**
         * Constructs a new LS2C_GetPostcardGiftListAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_GetPostcardGiftListAck);

        /** LS2C_GetPostcardGiftListAck code. */
        public code: Server2Client.LS2C_GetPostcardGiftListAck.AckCode;

        /** LS2C_GetPostcardGiftListAck giftList. */
        public giftList: Server2Client.LS2C_GetPostcardGiftListAck.IGiftData[];

        /**
         * Decodes a LS2C_GetPostcardGiftListAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_GetPostcardGiftListAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardGiftListAck;
    }

    namespace LS2C_GetPostcardGiftListAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a GiftData. */
        interface IGiftData {

            /** GiftData giftId */
            giftId?: (string|null);

            /** GiftData postcardId */
            postcardId?: (number|null);

            /** GiftData isReceived */
            isReceived?: (boolean|null);

            /** GiftData playerInfo */
            playerInfo?: (Server2Client.ILitePlayerInfo|null);
        }

        /** Represents a GiftData. */
        class GiftData implements IGiftData {

            /**
             * Constructs a new GiftData.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_GetPostcardGiftListAck.IGiftData);

            /** GiftData giftId. */
            public giftId: string;

            /** GiftData postcardId. */
            public postcardId: number;

            /** GiftData isReceived. */
            public isReceived: boolean;

            /** GiftData playerInfo. */
            public playerInfo?: (Server2Client.ILitePlayerInfo|null);

            /**
             * Decodes a GiftData message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns GiftData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_GetPostcardGiftListAck.GiftData;
        }
    }

    /** Properties of a LS2C_ReceivePostcardAck. */
    interface ILS2C_ReceivePostcardAck {

        /** LS2C_ReceivePostcardAck code */
        code?: (Server2Client.LS2C_ReceivePostcardAck.AckCode|null);

        /** LS2C_ReceivePostcardAck giftId */
        giftId?: (string|null);
    }

    /** Represents a LS2C_ReceivePostcardAck. */
    class LS2C_ReceivePostcardAck implements ILS2C_ReceivePostcardAck {

        /**
         * Constructs a new LS2C_ReceivePostcardAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ReceivePostcardAck);

        /** LS2C_ReceivePostcardAck code. */
        public code: Server2Client.LS2C_ReceivePostcardAck.AckCode;

        /** LS2C_ReceivePostcardAck giftId. */
        public giftId: string;

        /**
         * Decodes a LS2C_ReceivePostcardAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ReceivePostcardAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ReceivePostcardAck;
    }

    namespace LS2C_ReceivePostcardAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyReceived = 2,
            ReceiveCountLimit = 3,
            NoActivity = 4,
            NoData = 5,
            BellLimit = 6
        }
    }

    /** Properties of a LS2C_ExchangeRewardByPostcardBagIdAck. */
    interface ILS2C_ExchangeRewardByPostcardBagIdAck {

        /** LS2C_ExchangeRewardByPostcardBagIdAck code */
        code?: (Server2Client.LS2C_ExchangeRewardByPostcardBagIdAck.AckCode|null);

        /** LS2C_ExchangeRewardByPostcardBagIdAck items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_ExchangeRewardByPostcardBagIdAck. */
    class LS2C_ExchangeRewardByPostcardBagIdAck implements ILS2C_ExchangeRewardByPostcardBagIdAck {

        /**
         * Constructs a new LS2C_ExchangeRewardByPostcardBagIdAck.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ExchangeRewardByPostcardBagIdAck);

        /** LS2C_ExchangeRewardByPostcardBagIdAck code. */
        public code: Server2Client.LS2C_ExchangeRewardByPostcardBagIdAck.AckCode;

        /** LS2C_ExchangeRewardByPostcardBagIdAck items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_ExchangeRewardByPostcardBagIdAck message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ExchangeRewardByPostcardBagIdAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ExchangeRewardByPostcardBagIdAck;
    }

    namespace LS2C_ExchangeRewardByPostcardBagIdAck {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            AlreadyExchanged = 2,
            CardNotFull = 3
        }
    }

    /** Properties of a LS2C_ShareRequestForPostcard_Ack. */
    interface ILS2C_ShareRequestForPostcard_Ack {

        /** LS2C_ShareRequestForPostcard_Ack code */
        code?: (Server2Client.LS2C_ShareRequestForPostcard_Ack.AckCode|null);

        /** LS2C_ShareRequestForPostcard_Ack shareLinkUuid */
        shareLinkUuid?: (string|null);
    }

    /** Represents a LS2C_ShareRequestForPostcard_Ack. */
    class LS2C_ShareRequestForPostcard_Ack implements ILS2C_ShareRequestForPostcard_Ack {

        /**
         * Constructs a new LS2C_ShareRequestForPostcard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ShareRequestForPostcard_Ack);

        /** LS2C_ShareRequestForPostcard_Ack code. */
        public code: Server2Client.LS2C_ShareRequestForPostcard_Ack.AckCode;

        /** LS2C_ShareRequestForPostcard_Ack shareLinkUuid. */
        public shareLinkUuid: string;

        /**
         * Decodes a LS2C_ShareRequestForPostcard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ShareRequestForPostcard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ShareRequestForPostcard_Ack;
    }

    namespace LS2C_ShareRequestForPostcard_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            InvalidCard = 3,
            ShareCountLimit = 4
        }
    }

    /** Properties of a LS2C_ShareToSendPostcard_Ack. */
    interface ILS2C_ShareToSendPostcard_Ack {

        /** LS2C_ShareToSendPostcard_Ack code */
        code?: (Server2Client.LS2C_ShareToSendPostcard_Ack.AckCode|null);

        /** LS2C_ShareToSendPostcard_Ack recipientInfo */
        recipientInfo?: (Server2Client.ILitePlayerInfo|null);
    }

    /** Represents a LS2C_ShareToSendPostcard_Ack. */
    class LS2C_ShareToSendPostcard_Ack implements ILS2C_ShareToSendPostcard_Ack {

        /**
         * Constructs a new LS2C_ShareToSendPostcard_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_ShareToSendPostcard_Ack);

        /** LS2C_ShareToSendPostcard_Ack code. */
        public code: Server2Client.LS2C_ShareToSendPostcard_Ack.AckCode;

        /** LS2C_ShareToSendPostcard_Ack recipientInfo. */
        public recipientInfo?: (Server2Client.ILitePlayerInfo|null);

        /**
         * Decodes a LS2C_ShareToSendPostcard_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_ShareToSendPostcard_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_ShareToSendPostcard_Ack;
    }

    namespace LS2C_ShareToSendPostcard_Ack {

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

    /** Properties of a LS2C_PostcardExchangeGiftBoxInfo_Ack. */
    interface ILS2C_PostcardExchangeGiftBoxInfo_Ack {

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack code */
        code?: (Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.AckCode|null);

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack starsNum */
        starsNum?: (number|null);

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack boxes */
        boxes?: (Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.IBoxInfo[]|null);
    }

    /** Represents a LS2C_PostcardExchangeGiftBoxInfo_Ack. */
    class LS2C_PostcardExchangeGiftBoxInfo_Ack implements ILS2C_PostcardExchangeGiftBoxInfo_Ack {

        /**
         * Constructs a new LS2C_PostcardExchangeGiftBoxInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_PostcardExchangeGiftBoxInfo_Ack);

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack code. */
        public code: Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.AckCode;

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack starsNum. */
        public starsNum: number;

        /** LS2C_PostcardExchangeGiftBoxInfo_Ack boxes. */
        public boxes: Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.IBoxInfo[];

        /**
         * Decodes a LS2C_PostcardExchangeGiftBoxInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_PostcardExchangeGiftBoxInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack;
    }

    namespace LS2C_PostcardExchangeGiftBoxInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2
        }

        /** Properties of a BoxInfo. */
        interface IBoxInfo {

            /** BoxInfo id */
            id?: (number|null);

            /** BoxInfo costStars */
            costStars?: (number|null);

            /** BoxInfo cd */
            cd?: (number|null);
        }

        /** Represents a BoxInfo. */
        class BoxInfo implements IBoxInfo {

            /**
             * Constructs a new BoxInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.IBoxInfo);

            /** BoxInfo id. */
            public id: number;

            /** BoxInfo costStars. */
            public costStars: number;

            /** BoxInfo cd. */
            public cd: number;

            /**
             * Decodes a BoxInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns BoxInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_PostcardExchangeGiftBoxInfo_Ack.BoxInfo;
        }
    }

    /** Properties of a LS2C_PostcardExchangeGiftBox_Ack. */
    interface ILS2C_PostcardExchangeGiftBox_Ack {

        /** LS2C_PostcardExchangeGiftBox_Ack code */
        code?: (Server2Client.LS2C_PostcardExchangeGiftBox_Ack.AckCode|null);

        /** LS2C_PostcardExchangeGiftBox_Ack starsNum */
        starsNum?: (number|null);

        /** LS2C_PostcardExchangeGiftBox_Ack items */
        items?: (Server2Client.IItemInfo[]|null);
    }

    /** Represents a LS2C_PostcardExchangeGiftBox_Ack. */
    class LS2C_PostcardExchangeGiftBox_Ack implements ILS2C_PostcardExchangeGiftBox_Ack {

        /**
         * Constructs a new LS2C_PostcardExchangeGiftBox_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ILS2C_PostcardExchangeGiftBox_Ack);

        /** LS2C_PostcardExchangeGiftBox_Ack code. */
        public code: Server2Client.LS2C_PostcardExchangeGiftBox_Ack.AckCode;

        /** LS2C_PostcardExchangeGiftBox_Ack starsNum. */
        public starsNum: number;

        /** LS2C_PostcardExchangeGiftBox_Ack items. */
        public items: Server2Client.IItemInfo[];

        /**
         * Decodes a LS2C_PostcardExchangeGiftBox_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LS2C_PostcardExchangeGiftBox_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.LS2C_PostcardExchangeGiftBox_Ack;
    }

    namespace LS2C_PostcardExchangeGiftBox_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1,
            NoActivity = 2,
            StarsNotEnough = 3,
            InCD = 4,
            InvalidBoxId = 5
        }
    }

    /** Properties of a SS2C_GetBellRankInfo_Ack. */
    interface ISS2C_GetBellRankInfo_Ack {

        /** SS2C_GetBellRankInfo_Ack code */
        code?: (Server2Client.SS2C_GetBellRankInfo_Ack.AckCode|null);

        /** SS2C_GetBellRankInfo_Ack users */
        users?: (Server2Client.SS2C_GetBellRankInfo_Ack.IUserInfo[]|null);

        /** SS2C_GetBellRankInfo_Ack owner */
        owner?: (Server2Client.SS2C_GetBellRankInfo_Ack.IUserInfo|null);

        /** SS2C_GetBellRankInfo_Ack rankCode */
        rankCode?: (number|null);
    }

    /** Represents a SS2C_GetBellRankInfo_Ack. */
    class SS2C_GetBellRankInfo_Ack implements ISS2C_GetBellRankInfo_Ack {

        /**
         * Constructs a new SS2C_GetBellRankInfo_Ack.
         * @param [p] Properties to set
         */
        constructor(p?: Server2Client.ISS2C_GetBellRankInfo_Ack);

        /** SS2C_GetBellRankInfo_Ack code. */
        public code: Server2Client.SS2C_GetBellRankInfo_Ack.AckCode;

        /** SS2C_GetBellRankInfo_Ack users. */
        public users: Server2Client.SS2C_GetBellRankInfo_Ack.IUserInfo[];

        /** SS2C_GetBellRankInfo_Ack owner. */
        public owner?: (Server2Client.SS2C_GetBellRankInfo_Ack.IUserInfo|null);

        /** SS2C_GetBellRankInfo_Ack rankCode. */
        public rankCode: number;

        /**
         * Decodes a SS2C_GetBellRankInfo_Ack message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns SS2C_GetBellRankInfo_Ack
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetBellRankInfo_Ack;
    }

    namespace SS2C_GetBellRankInfo_Ack {

        /** AckCode enum. */
        enum AckCode {
            Fail = 0,
            Success = 1
        }

        /** Properties of a UserInfo. */
        interface IUserInfo {

            /** UserInfo fid */
            fid?: (string|null);

            /** UserInfo name */
            name?: (string|null);

            /** UserInfo avatar */
            avatar?: (string|null);

            /** UserInfo adCode */
            adCode?: (string|null);

            /** UserInfo score */
            score?: (number|null);

            /** UserInfo rank */
            rank?: (number|null);
        }

        /** Represents a UserInfo. */
        class UserInfo implements IUserInfo {

            /**
             * Constructs a new UserInfo.
             * @param [p] Properties to set
             */
            constructor(p?: Server2Client.SS2C_GetBellRankInfo_Ack.IUserInfo);

            /** UserInfo fid. */
            public fid: string;

            /** UserInfo name. */
            public name: string;

            /** UserInfo avatar. */
            public avatar: string;

            /** UserInfo adCode. */
            public adCode: string;

            /** UserInfo score. */
            public score: number;

            /** UserInfo rank. */
            public rank: number;

            /**
             * Decodes a UserInfo message from the specified reader or buffer.
             * @param r Reader or buffer to decode from
             * @param [l] Message length if known beforehand
             * @returns UserInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): Server2Client.SS2C_GetBellRankInfo_Ack.UserInfo;
        }
    }
}

/** Namespace common. */
export namespace common {

    /** AckCode enum. */
    enum AckCode {
        Fail = 0,
        Success = 1,
        LimitExceeded = 2,
        Occupied = 3,
        NotExist = 4
    }

    /** Role enum. */
    enum Role {
        Defender = 0,
        Attacker = 1,
        HelpDefender = 2,
        HelpAttacker = 3
    }

    /** ItemType enum. */
    enum ItemType {
        CardMaterial = 0
    }

    /** AnimalStatus enum. */
    enum AnimalStatus {
        Free = 0,
        Working = 1,
        Helping = 2
    }

    /** TimerType enum. */
    enum TimerType {
        FinishCarry = 0
    }

    /** ListType enum. */
    enum ListType {
        Nearby = 0,
        Enemy = 1,
        Friend = 2
    }

    /** LogType enum. */
    enum LogType {
        Refresh = 0,
        Attack = 1,
        Defend = 2,
        Help = 3,
        BeHelped = 4
    }

    /** GiftType enum. */
    enum GiftType {
        GiftFriend = 0
    }

    /** GiftStatus enum. */
    enum GiftStatus {
        CanAward = 0,
        Awarded = 1
    }

    /** RedPoint enum. */
    enum RedPoint {
        Default = 0,
        ELog = 1,
        EFriendGift = 2,
        ERedPacket = 4
    }

    /** Properties of a PlayerInfo. */
    interface IPlayerInfo {

        /** PlayerInfo fid */
        fid?: (string|null);

        /** PlayerInfo nickname */
        nickname?: (string|null);

        /** PlayerInfo avatar */
        avatar?: (string|null);

        /** PlayerInfo adCode */
        adCode?: (string|null);

        /** PlayerInfo planetId */
        planetId?: (string|null);

        /** PlayerInfo skin */
        skin?: (number|null);
    }

    /** Represents a PlayerInfo. */
    class PlayerInfo implements IPlayerInfo {

        /**
         * Constructs a new PlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: common.IPlayerInfo);

        /** PlayerInfo fid. */
        public fid: string;

        /** PlayerInfo nickname. */
        public nickname: string;

        /** PlayerInfo avatar. */
        public avatar: string;

        /** PlayerInfo adCode. */
        public adCode: string;

        /** PlayerInfo planetId. */
        public planetId: string;

        /** PlayerInfo skin. */
        public skin: number;

        /**
         * Decodes a PlayerInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlayerInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.PlayerInfo;
    }

    /** Properties of a RallyItem. */
    interface IRallyItem {

        /** RallyItem serialId */
        serialId?: (string|null);

        /** RallyItem id */
        id?: (number|null);

        /** RallyItem count */
        count?: (number|null);
    }

    /** Represents a RallyItem. */
    class RallyItem implements IRallyItem {

        /**
         * Constructs a new RallyItem.
         * @param [p] Properties to set
         */
        constructor(p?: common.IRallyItem);

        /** RallyItem serialId. */
        public serialId: string;

        /** RallyItem id. */
        public id: number;

        /** RallyItem count. */
        public count: number;

        /**
         * Decodes a RallyItem message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns RallyItem
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.RallyItem;
    }

    /** Properties of an Animal. */
    interface IAnimal {

        /** Animal serialId */
        serialId?: (string|null);

        /** Animal id */
        id?: (number|null);

        /** Animal lvl */
        lvl?: (number|null);

        /** Animal atWhichTrack */
        atWhichTrack?: (number|null);

        /** Animal status */
        status?: (common.AnimalStatus|null);

        /** Animal atWhoseGround */
        atWhoseGround?: (string|null);
    }

    /** Represents an Animal. */
    class Animal implements IAnimal {

        /**
         * Constructs a new Animal.
         * @param [p] Properties to set
         */
        constructor(p?: common.IAnimal);

        /** Animal serialId. */
        public serialId: string;

        /** Animal id. */
        public id: number;

        /** Animal lvl. */
        public lvl: number;

        /** Animal atWhichTrack. */
        public atWhichTrack: number;

        /** Animal status. */
        public status: common.AnimalStatus;

        /** Animal atWhoseGround. */
        public atWhoseGround: string;

        /**
         * Decodes an Animal message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Animal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.Animal;
    }

    /** Properties of a LiteAnimal. */
    interface ILiteAnimal {

        /** LiteAnimal serialId */
        serialId?: (string|null);

        /** LiteAnimal id */
        id?: (number|null);
    }

    /** Represents a LiteAnimal. */
    class LiteAnimal implements ILiteAnimal {

        /**
         * Constructs a new LiteAnimal.
         * @param [p] Properties to set
         */
        constructor(p?: common.ILiteAnimal);

        /** LiteAnimal serialId. */
        public serialId: string;

        /** LiteAnimal id. */
        public id: number;

        /**
         * Decodes a LiteAnimal message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns LiteAnimal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.LiteAnimal;
    }

    /** Properties of a PlayerState. */
    interface IPlayerState {

        /** PlayerState playerInfo */
        playerInfo?: (common.IPlayerInfo|null);

        /** PlayerState atWhoseGround */
        atWhoseGround?: (string|null);

        /** PlayerState cards */
        cards?: ({ [k: string]: common.IAnimal }|null);

        /** PlayerState items */
        items?: ({ [k: string]: number }|null);

        /** PlayerState awards */
        awards?: ({ [k: string]: number }|null);

        /** PlayerState refreshNearbyTs */
        refreshNearbyTs?: (number|null);

        /** PlayerState maxCards */
        maxCards?: (number|null);

        /** PlayerState score */
        score?: (number|null);
    }

    /** Represents a PlayerState. */
    class PlayerState implements IPlayerState {

        /**
         * Constructs a new PlayerState.
         * @param [p] Properties to set
         */
        constructor(p?: common.IPlayerState);

        /** PlayerState playerInfo. */
        public playerInfo?: (common.IPlayerInfo|null);

        /** PlayerState atWhoseGround. */
        public atWhoseGround: string;

        /** PlayerState cards. */
        public cards: { [k: string]: common.IAnimal };

        /** PlayerState items. */
        public items: { [k: string]: number };

        /** PlayerState awards. */
        public awards: { [k: string]: number };

        /** PlayerState refreshNearbyTs. */
        public refreshNearbyTs: number;

        /** PlayerState maxCards. */
        public maxCards: number;

        /** PlayerState score. */
        public score: number;

        /**
         * Decodes a PlayerState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns PlayerState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.PlayerState;
    }

    /** Properties of a CampInfo. */
    interface ICampInfo {

        /** CampInfo playerInfo */
        playerInfo?: (common.IPlayerInfo|null);

        /** CampInfo power */
        power?: (number|null);

        /** CampInfo potionCnt */
        potionCnt?: (number|null);

        /** CampInfo cheers */
        cheers?: ({ [k: string]: string }|null);

        /** CampInfo animals */
        animals?: (common.ILiteAnimal[]|null);
    }

    /** Represents a CampInfo. */
    class CampInfo implements ICampInfo {

        /**
         * Constructs a new CampInfo.
         * @param [p] Properties to set
         */
        constructor(p?: common.ICampInfo);

        /** CampInfo playerInfo. */
        public playerInfo?: (common.IPlayerInfo|null);

        /** CampInfo power. */
        public power: number;

        /** CampInfo potionCnt. */
        public potionCnt: number;

        /** CampInfo cheers. */
        public cheers: { [k: string]: string };

        /** CampInfo animals. */
        public animals: common.ILiteAnimal[];

        /**
         * Decodes a CampInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns CampInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.CampInfo;
    }

    /** Properties of a TrackState. */
    interface ITrackState {

        /** TrackState groundOwner */
        groundOwner?: (common.IPlayerInfo|null);

        /** TrackState serialId */
        serialId?: (string|null);

        /** TrackState idx */
        idx?: (number|null);

        /** TrackState size */
        size?: (number|null);

        /** TrackState awardId */
        awardId?: (number|null);

        /** TrackState exchangeCnt */
        exchangeCnt?: (number|null);

        /** TrackState goalPoint */
        goalPoint?: (number|null);

        /** TrackState currPoint */
        currPoint?: (number|null);

        /** TrackState optionTs */
        optionTs?: (number|null);

        /** TrackState finishTs */
        finishTs?: (number|null);

        /** TrackState defendCamps */
        defendCamps?: (common.ICampInfo[]|null);

        /** TrackState attackCamps */
        attackCamps?: (common.ICampInfo[]|null);
    }

    /** Represents a TrackState. */
    class TrackState implements ITrackState {

        /**
         * Constructs a new TrackState.
         * @param [p] Properties to set
         */
        constructor(p?: common.ITrackState);

        /** TrackState groundOwner. */
        public groundOwner?: (common.IPlayerInfo|null);

        /** TrackState serialId. */
        public serialId: string;

        /** TrackState idx. */
        public idx: number;

        /** TrackState size. */
        public size: number;

        /** TrackState awardId. */
        public awardId: number;

        /** TrackState exchangeCnt. */
        public exchangeCnt: number;

        /** TrackState goalPoint. */
        public goalPoint: number;

        /** TrackState currPoint. */
        public currPoint: number;

        /** TrackState optionTs. */
        public optionTs: number;

        /** TrackState finishTs. */
        public finishTs: number;

        /** TrackState defendCamps. */
        public defendCamps: common.ICampInfo[];

        /** TrackState attackCamps. */
        public attackCamps: common.ICampInfo[];

        /**
         * Decodes a TrackState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns TrackState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.TrackState;
    }

    /** Properties of a GroundState. */
    interface IGroundState {

        /** GroundState owner */
        owner?: (common.IPlayerInfo|null);

        /** GroundState lvl */
        lvl?: (number|null);

        /** GroundState sid */
        sid?: (number|null);

        /** GroundState refreshAwardsTs */
        refreshAwardsTs?: (number|null);

        /** GroundState visitors */
        visitors?: ({ [k: string]: string }|null);

        /** GroundState tracks */
        tracks?: (common.ITrackState[]|null);
    }

    /** Represents a GroundState. */
    class GroundState implements IGroundState {

        /**
         * Constructs a new GroundState.
         * @param [p] Properties to set
         */
        constructor(p?: common.IGroundState);

        /** GroundState owner. */
        public owner?: (common.IPlayerInfo|null);

        /** GroundState lvl. */
        public lvl: number;

        /** GroundState sid. */
        public sid: number;

        /** GroundState refreshAwardsTs. */
        public refreshAwardsTs: number;

        /** GroundState visitors. */
        public visitors: { [k: string]: string };

        /** GroundState tracks. */
        public tracks: common.ITrackState[];

        /**
         * Decodes a GroundState message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns GroundState
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.GroundState;
    }

    /** Properties of a Log. */
    interface ILog {

        /** Log ts */
        ts?: (number|null);

        /** Log award */
        award?: (number|null);

        /** Log type */
        type?: (common.LogType|null);

        /** Log isSuccess */
        isSuccess?: (boolean|null);

        /** Log enemies */
        enemies?: (common.IPlayerInfo[]|null);

        /** Log count */
        count?: (number|null);
    }

    /** Represents a Log. */
    class Log implements ILog {

        /**
         * Constructs a new Log.
         * @param [p] Properties to set
         */
        constructor(p?: common.ILog);

        /** Log ts. */
        public ts: number;

        /** Log award. */
        public award: number;

        /** Log type. */
        public type: common.LogType;

        /** Log isSuccess. */
        public isSuccess: boolean;

        /** Log enemies. */
        public enemies: common.IPlayerInfo[];

        /** Log count. */
        public count: number;

        /**
         * Decodes a Log message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns Log
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.Log;
    }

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
        constructor(p?: common.IHeartBeatReqInfo);

        /** HeartBeatReqInfo clientTime. */
        public clientTime: number;

        /**
         * Decodes a HeartBeatReqInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns HeartBeatReqInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.HeartBeatReqInfo;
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
        constructor(p?: common.IHeartBeatAckInfo);

        /** HeartBeatAckInfo serverTime. */
        public serverTime: number;

        /**
         * Decodes a HeartBeatAckInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns HeartBeatAckInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.HeartBeatAckInfo;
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
    }

    /** Represents a UserLoginNtfInfo. */
    class UserLoginNtfInfo implements IUserLoginNtfInfo {

        /**
         * Constructs a new UserLoginNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: common.IUserLoginNtfInfo);

        /** UserLoginNtfInfo reConnectToken. */
        public reConnectToken: string;

        /**
         * Decodes a UserLoginNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserLoginNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.UserLoginNtfInfo;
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
        closeType?: (common.UserCloseConnectNtfInfo.CloseType|null);
    }

    /** Represents a UserCloseConnectNtfInfo. */
    class UserCloseConnectNtfInfo implements IUserCloseConnectNtfInfo {

        /**
         * Constructs a new UserCloseConnectNtfInfo.
         * @param [p] Properties to set
         */
        constructor(p?: common.IUserCloseConnectNtfInfo);

        /** UserCloseConnectNtfInfo closeType. */
        public closeType: common.UserCloseConnectNtfInfo.CloseType;

        /**
         * Decodes a UserCloseConnectNtfInfo message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns UserCloseConnectNtfInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.UserCloseConnectNtfInfo;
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
        constructor(p?: common.IClientPrepared);

        /**
         * Decodes a ClientPrepared message from the specified reader or buffer.
         * @param r Reader or buffer to decode from
         * @param [l] Message length if known beforehand
         * @returns ClientPrepared
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        public static decode(r: ($protobuf.Reader|Uint8Array), l?: number): common.ClientPrepared;
    }

    namespace ClientPrepared {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 1005
        }
    }
}

/** Namespace common_protocol. */
export namespace common_protocol {

    /** RedDotType enum. */
    enum RedDotType {
        zero = 0,
        SkinCollection = 1,
        PlayerCard = 2
    }

    /** EDiamondCostType enum. */
    enum EDiamondCostType {
        EDiamondCostDefault = 0,
        MatchItem = 1,
        Exchange = 2,
        LoginAct = 3
    }
}
