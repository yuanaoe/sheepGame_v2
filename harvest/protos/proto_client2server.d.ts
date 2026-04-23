/* eslint-disable @typescript-eslint/no-empty-interface */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace Client2Server. */
export namespace Client2Server {

    /** ECrushModeItemType enum. */
    enum ECrushModeItemType {
        Invalid = 0,
        RemoveBlock = -1,
        CancelBlock = -2,
        RandomBlocks = -3,
        Relive = -4,
        Alien = -5
    }

    /** EAccountPlatform enum. */
    enum EAccountPlatform {
        PlatformInvalid = 0,
        PlatformWx = 1,
        PlatformQQ = 2,
        PlatformTT = 3,
        PlatformVIVO = 4,
        PlatformOPPO = 5,
        PlatformKS = 6,
        PlatformLt = 7,
        PlatformTTFree = 8,
        PlatformHW = 9,
        PlatformAli = 10,
        PlatformXhs = 11,
        PlatformAliFarm = 12,
        PlatformJD = 14,
        PlatformBeta = 999
    }

    /** EOsType enum. */
    enum EOsType {
        None = 0,
        Android = 1,
        IOS = 2,
        Windows = 3,
        Mac = 4,
        Ohos = 5
    }

    /** Properties of a C2PS_DailyMatch_Start. */
    interface IC2PS_DailyMatch_Start {

        /** C2PS_DailyMatch_Start version */
        version?: (number|null);

        /** C2PS_DailyMatch_Start matchSeed */
        matchSeed?: (number|null);

        /** C2PS_DailyMatch_Start platform */
        platform?: (Client2Server.EAccountPlatform|null);
    }

    /** Represents a C2PS_DailyMatch_Start. */
    class C2PS_DailyMatch_Start implements IC2PS_DailyMatch_Start {

        /**
         * Constructs a new C2PS_DailyMatch_Start.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_Start);

        /** C2PS_DailyMatch_Start version. */
        public version: number;

        /** C2PS_DailyMatch_Start matchSeed. */
        public matchSeed: number;

        /** C2PS_DailyMatch_Start platform. */
        public platform: Client2Server.EAccountPlatform;

        /**
         * Encodes the specified C2PS_DailyMatch_Start message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_Start.verify|verify} messages.
         * @param m C2PS_DailyMatch_Start message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_Start, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_Start {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30101
        }
    }

    /** Properties of a C2PS_DailyMatch_MoveStep. */
    interface IC2PS_DailyMatch_MoveStep {

        /** C2PS_DailyMatch_MoveStep matchToken */
        matchToken?: (string|null);

        /** C2PS_DailyMatch_MoveStep blockId */
        blockId?: (number|null);
    }

    /** Represents a C2PS_DailyMatch_MoveStep. */
    class C2PS_DailyMatch_MoveStep implements IC2PS_DailyMatch_MoveStep {

        /**
         * Constructs a new C2PS_DailyMatch_MoveStep.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_MoveStep);

        /** C2PS_DailyMatch_MoveStep matchToken. */
        public matchToken: string;

        /** C2PS_DailyMatch_MoveStep blockId. */
        public blockId: number;

        /**
         * Encodes the specified C2PS_DailyMatch_MoveStep message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_MoveStep.verify|verify} messages.
         * @param m C2PS_DailyMatch_MoveStep message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_MoveStep, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_MoveStep {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30102
        }
    }

    /** Properties of a C2PS_DailyMatch_GiveUp. */
    interface IC2PS_DailyMatch_GiveUp {

        /** C2PS_DailyMatch_GiveUp matchToken */
        matchToken?: (string|null);
    }

    /** Represents a C2PS_DailyMatch_GiveUp. */
    class C2PS_DailyMatch_GiveUp implements IC2PS_DailyMatch_GiveUp {

        /**
         * Constructs a new C2PS_DailyMatch_GiveUp.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_GiveUp);

        /** C2PS_DailyMatch_GiveUp matchToken. */
        public matchToken: string;

        /**
         * Encodes the specified C2PS_DailyMatch_GiveUp message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_GiveUp.verify|verify} messages.
         * @param m C2PS_DailyMatch_GiveUp message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_GiveUp, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_GiveUp {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30103
        }
    }

    /** Properties of a C2PS_DailyMatch_FullStateSync. */
    interface IC2PS_DailyMatch_FullStateSync {

        /** C2PS_DailyMatch_FullStateSync matchToken */
        matchToken?: (string|null);
    }

    /** Represents a C2PS_DailyMatch_FullStateSync. */
    class C2PS_DailyMatch_FullStateSync implements IC2PS_DailyMatch_FullStateSync {

        /**
         * Constructs a new C2PS_DailyMatch_FullStateSync.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_FullStateSync);

        /** C2PS_DailyMatch_FullStateSync matchToken. */
        public matchToken: string;

        /**
         * Encodes the specified C2PS_DailyMatch_FullStateSync message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_FullStateSync.verify|verify} messages.
         * @param m C2PS_DailyMatch_FullStateSync message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_FullStateSync, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_FullStateSync {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30104
        }
    }

    /** Properties of a C2PS_DailyMatch_UseItem. */
    interface IC2PS_DailyMatch_UseItem {

        /** C2PS_DailyMatch_UseItem matchToken */
        matchToken?: (string|null);

        /** C2PS_DailyMatch_UseItem itemId */
        itemId?: (Client2Server.ECrushModeItemType|null);
    }

    /** Represents a C2PS_DailyMatch_UseItem. */
    class C2PS_DailyMatch_UseItem implements IC2PS_DailyMatch_UseItem {

        /**
         * Constructs a new C2PS_DailyMatch_UseItem.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_UseItem);

        /** C2PS_DailyMatch_UseItem matchToken. */
        public matchToken: string;

        /** C2PS_DailyMatch_UseItem itemId. */
        public itemId: Client2Server.ECrushModeItemType;

        /**
         * Encodes the specified C2PS_DailyMatch_UseItem message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_UseItem.verify|verify} messages.
         * @param m C2PS_DailyMatch_UseItem message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_UseItem, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_UseItem {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30105
        }
    }

    /** Properties of a C2PS_EatMatch_Start. */
    interface IC2PS_EatMatch_Start {

        /** C2PS_EatMatch_Start matchToken */
        matchToken?: (string|null);
    }

    /** Represents a C2PS_EatMatch_Start. */
    class C2PS_EatMatch_Start implements IC2PS_EatMatch_Start {

        /**
         * Constructs a new C2PS_EatMatch_Start.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_EatMatch_Start);

        /** C2PS_EatMatch_Start matchToken. */
        public matchToken: string;

        /**
         * Encodes the specified C2PS_EatMatch_Start message. Does not implicitly {@link Client2Server.C2PS_EatMatch_Start.verify|verify} messages.
         * @param m C2PS_EatMatch_Start message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_EatMatch_Start, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_EatMatch_Start {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30106
        }
    }

    /** Properties of a C2PS_EatMatch_End. */
    interface IC2PS_EatMatch_End {

        /** C2PS_EatMatch_End version */
        version?: (number|null);

        /** C2PS_EatMatch_End matchData */
        matchData?: (string|null);

        /** C2PS_EatMatch_End score */
        score?: (number|null);
    }

    /** Represents a C2PS_EatMatch_End. */
    class C2PS_EatMatch_End implements IC2PS_EatMatch_End {

        /**
         * Constructs a new C2PS_EatMatch_End.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_EatMatch_End);

        /** C2PS_EatMatch_End version. */
        public version: number;

        /** C2PS_EatMatch_End matchData. */
        public matchData: string;

        /** C2PS_EatMatch_End score. */
        public score: number;

        /**
         * Encodes the specified C2PS_EatMatch_End message. Does not implicitly {@link Client2Server.C2PS_EatMatch_End.verify|verify} messages.
         * @param m C2PS_EatMatch_End message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_EatMatch_End, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_EatMatch_End {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30107
        }
    }

    /** Properties of a C2PS_EatMatch_RoomInfo. */
    interface IC2PS_EatMatch_RoomInfo {
    }

    /** Represents a C2PS_EatMatch_RoomInfo. */
    class C2PS_EatMatch_RoomInfo implements IC2PS_EatMatch_RoomInfo {

        /**
         * Constructs a new C2PS_EatMatch_RoomInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_EatMatch_RoomInfo);

        /**
         * Encodes the specified C2PS_EatMatch_RoomInfo message. Does not implicitly {@link Client2Server.C2PS_EatMatch_RoomInfo.verify|verify} messages.
         * @param m C2PS_EatMatch_RoomInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_EatMatch_RoomInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_EatMatch_RoomInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30108
        }
    }

    /** Properties of a C2PS_Start_Game. */
    interface IC2PS_Start_Game {
    }

    /** Represents a C2PS_Start_Game. */
    class C2PS_Start_Game implements IC2PS_Start_Game {

        /**
         * Constructs a new C2PS_Start_Game.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_Start_Game);

        /**
         * Encodes the specified C2PS_Start_Game message. Does not implicitly {@link Client2Server.C2PS_Start_Game.verify|verify} messages.
         * @param m C2PS_Start_Game message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_Start_Game, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_Start_Game {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30109
        }
    }

    /** Properties of a C2PS_End_Game. */
    interface IC2PS_End_Game {
    }

    /** Represents a C2PS_End_Game. */
    class C2PS_End_Game implements IC2PS_End_Game {

        /**
         * Constructs a new C2PS_End_Game.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_End_Game);

        /**
         * Encodes the specified C2PS_End_Game message. Does not implicitly {@link Client2Server.C2PS_End_Game.verify|verify} messages.
         * @param m C2PS_End_Game message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_End_Game, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_End_Game {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30110
        }
    }

    /** Properties of a C2PS_GetPlayerCoinNum. */
    interface IC2PS_GetPlayerCoinNum {
    }

    /** Represents a C2PS_GetPlayerCoinNum. */
    class C2PS_GetPlayerCoinNum implements IC2PS_GetPlayerCoinNum {

        /**
         * Constructs a new C2PS_GetPlayerCoinNum.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetPlayerCoinNum);

        /**
         * Encodes the specified C2PS_GetPlayerCoinNum message. Does not implicitly {@link Client2Server.C2PS_GetPlayerCoinNum.verify|verify} messages.
         * @param m C2PS_GetPlayerCoinNum message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetPlayerCoinNum, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetPlayerCoinNum {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30111
        }
    }

    /** Properties of a C2PS_ClaimCoinStart. */
    interface IC2PS_ClaimCoinStart {
    }

    /** Represents a C2PS_ClaimCoinStart. */
    class C2PS_ClaimCoinStart implements IC2PS_ClaimCoinStart {

        /**
         * Constructs a new C2PS_ClaimCoinStart.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimCoinStart);

        /**
         * Encodes the specified C2PS_ClaimCoinStart message. Does not implicitly {@link Client2Server.C2PS_ClaimCoinStart.verify|verify} messages.
         * @param m C2PS_ClaimCoinStart message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimCoinStart, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimCoinStart {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30112
        }
    }

    /** Properties of a C2PS_ClaimCoin. */
    interface IC2PS_ClaimCoin {

        /** C2PS_ClaimCoin adToken */
        adToken?: (string|null);
    }

    /** Represents a C2PS_ClaimCoin. */
    class C2PS_ClaimCoin implements IC2PS_ClaimCoin {

        /**
         * Constructs a new C2PS_ClaimCoin.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimCoin);

        /** C2PS_ClaimCoin adToken. */
        public adToken: string;

        /**
         * Encodes the specified C2PS_ClaimCoin message. Does not implicitly {@link Client2Server.C2PS_ClaimCoin.verify|verify} messages.
         * @param m C2PS_ClaimCoin message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimCoin, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimCoin {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30113
        }
    }

    /** Properties of a C2PS_Login. */
    interface IC2PS_Login {

        /** C2PS_Login accountPlatform */
        accountPlatform?: (Client2Server.EAccountPlatform|null);

        /** C2PS_Login platformCode */
        platformCode?: (string|null);
    }

    /** Represents a C2PS_Login. */
    class C2PS_Login implements IC2PS_Login {

        /**
         * Constructs a new C2PS_Login.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_Login);

        /** C2PS_Login accountPlatform. */
        public accountPlatform: Client2Server.EAccountPlatform;

        /** C2PS_Login platformCode. */
        public platformCode: string;

        /**
         * Encodes the specified C2PS_Login message. Does not implicitly {@link Client2Server.C2PS_Login.verify|verify} messages.
         * @param m C2PS_Login message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_Login, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_Login {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30114
        }
    }

    /** Properties of a C2PS_DailyMatch_MoveStepEx. */
    interface IC2PS_DailyMatch_MoveStepEx {

        /** C2PS_DailyMatch_MoveStepEx matchToken */
        matchToken?: (string|null);

        /** C2PS_DailyMatch_MoveStepEx blockId */
        blockId?: (number|null);
    }

    /** Represents a C2PS_DailyMatch_MoveStepEx. */
    class C2PS_DailyMatch_MoveStepEx implements IC2PS_DailyMatch_MoveStepEx {

        /**
         * Constructs a new C2PS_DailyMatch_MoveStepEx.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_MoveStepEx);

        /** C2PS_DailyMatch_MoveStepEx matchToken. */
        public matchToken: string;

        /** C2PS_DailyMatch_MoveStepEx blockId. */
        public blockId: number;

        /**
         * Encodes the specified C2PS_DailyMatch_MoveStepEx message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_MoveStepEx.verify|verify} messages.
         * @param m C2PS_DailyMatch_MoveStepEx message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_MoveStepEx, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_MoveStepEx {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30115
        }
    }

    /** Properties of a C2PS_ClaimDouYinSidebarAward. */
    interface IC2PS_ClaimDouYinSidebarAward {

        /** C2PS_ClaimDouYinSidebarAward planetCoinNum */
        planetCoinNum?: (number|null);
    }

    /** Represents a C2PS_ClaimDouYinSidebarAward. */
    class C2PS_ClaimDouYinSidebarAward implements IC2PS_ClaimDouYinSidebarAward {

        /**
         * Constructs a new C2PS_ClaimDouYinSidebarAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimDouYinSidebarAward);

        /** C2PS_ClaimDouYinSidebarAward planetCoinNum. */
        public planetCoinNum: number;

        /**
         * Encodes the specified C2PS_ClaimDouYinSidebarAward message. Does not implicitly {@link Client2Server.C2PS_ClaimDouYinSidebarAward.verify|verify} messages.
         * @param m C2PS_ClaimDouYinSidebarAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimDouYinSidebarAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimDouYinSidebarAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30116
        }
    }

    /** Properties of a C2SS_GetDouYinSidebarAward. */
    interface IC2SS_GetDouYinSidebarAward {
    }

    /** Represents a C2SS_GetDouYinSidebarAward. */
    class C2SS_GetDouYinSidebarAward implements IC2SS_GetDouYinSidebarAward {

        /**
         * Constructs a new C2SS_GetDouYinSidebarAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetDouYinSidebarAward);

        /**
         * Encodes the specified C2SS_GetDouYinSidebarAward message. Does not implicitly {@link Client2Server.C2SS_GetDouYinSidebarAward.verify|verify} messages.
         * @param m C2SS_GetDouYinSidebarAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetDouYinSidebarAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetDouYinSidebarAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30117
        }
    }

    /** Properties of a C2PS_DailyMatch_MoveStep_Encrypt. */
    interface IC2PS_DailyMatch_MoveStep_Encrypt {

        /** C2PS_DailyMatch_MoveStep_Encrypt matchToken */
        matchToken?: (string|null);

        /** C2PS_DailyMatch_MoveStep_Encrypt blockId */
        blockId?: (number|null);
    }

    /** Represents a C2PS_DailyMatch_MoveStep_Encrypt. */
    class C2PS_DailyMatch_MoveStep_Encrypt implements IC2PS_DailyMatch_MoveStep_Encrypt {

        /**
         * Constructs a new C2PS_DailyMatch_MoveStep_Encrypt.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DailyMatch_MoveStep_Encrypt);

        /** C2PS_DailyMatch_MoveStep_Encrypt matchToken. */
        public matchToken: string;

        /** C2PS_DailyMatch_MoveStep_Encrypt blockId. */
        public blockId: number;

        /**
         * Encodes the specified C2PS_DailyMatch_MoveStep_Encrypt message. Does not implicitly {@link Client2Server.C2PS_DailyMatch_MoveStep_Encrypt.verify|verify} messages.
         * @param m C2PS_DailyMatch_MoveStep_Encrypt message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DailyMatch_MoveStep_Encrypt, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DailyMatch_MoveStep_Encrypt {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30118
        }
    }

    /** Properties of a C2LS_ClaimIndividualReward. */
    interface IC2LS_ClaimIndividualReward {

        /** C2LS_ClaimIndividualReward rankLevel */
        rankLevel?: (number|null);
    }

    /** Represents a C2LS_ClaimIndividualReward. */
    class C2LS_ClaimIndividualReward implements IC2LS_ClaimIndividualReward {

        /**
         * Constructs a new C2LS_ClaimIndividualReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimIndividualReward);

        /** C2LS_ClaimIndividualReward rankLevel. */
        public rankLevel: number;

        /**
         * Encodes the specified C2LS_ClaimIndividualReward message. Does not implicitly {@link Client2Server.C2LS_ClaimIndividualReward.verify|verify} messages.
         * @param m C2LS_ClaimIndividualReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimIndividualReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimIndividualReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30119
        }
    }

    /** Properties of a C2SS_GetAnnualReport. */
    interface IC2SS_GetAnnualReport {

        /** C2SS_GetAnnualReport uid */
        uid?: (string|null);
    }

    /** Represents a C2SS_GetAnnualReport. */
    class C2SS_GetAnnualReport implements IC2SS_GetAnnualReport {

        /**
         * Constructs a new C2SS_GetAnnualReport.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetAnnualReport);

        /** C2SS_GetAnnualReport uid. */
        public uid: string;

        /**
         * Encodes the specified C2SS_GetAnnualReport message. Does not implicitly {@link Client2Server.C2SS_GetAnnualReport.verify|verify} messages.
         * @param m C2SS_GetAnnualReport message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetAnnualReport, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetAnnualReport {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30120
        }
    }

    /** Properties of a C2SS_GetPlanetOfferPlanetInfo. */
    interface IC2SS_GetPlanetOfferPlanetInfo {

        /** C2SS_GetPlanetOfferPlanetInfo id */
        id?: (string|null);
    }

    /** Represents a C2SS_GetPlanetOfferPlanetInfo. */
    class C2SS_GetPlanetOfferPlanetInfo implements IC2SS_GetPlanetOfferPlanetInfo {

        /**
         * Constructs a new C2SS_GetPlanetOfferPlanetInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetPlanetOfferPlanetInfo);

        /** C2SS_GetPlanetOfferPlanetInfo id. */
        public id: string;

        /**
         * Encodes the specified C2SS_GetPlanetOfferPlanetInfo message. Does not implicitly {@link Client2Server.C2SS_GetPlanetOfferPlanetInfo.verify|verify} messages.
         * @param m C2SS_GetPlanetOfferPlanetInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetPlanetOfferPlanetInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetPlanetOfferPlanetInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30121
        }
    }

    /** Properties of a C2SS_GetPlanetOfferPlayerInfo. */
    interface IC2SS_GetPlanetOfferPlayerInfo {

        /** C2SS_GetPlanetOfferPlayerInfo id */
        id?: (string|null);
    }

    /** Represents a C2SS_GetPlanetOfferPlayerInfo. */
    class C2SS_GetPlanetOfferPlayerInfo implements IC2SS_GetPlanetOfferPlayerInfo {

        /**
         * Constructs a new C2SS_GetPlanetOfferPlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetPlanetOfferPlayerInfo);

        /** C2SS_GetPlanetOfferPlayerInfo id. */
        public id: string;

        /**
         * Encodes the specified C2SS_GetPlanetOfferPlayerInfo message. Does not implicitly {@link Client2Server.C2SS_GetPlanetOfferPlayerInfo.verify|verify} messages.
         * @param m C2SS_GetPlanetOfferPlayerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetPlanetOfferPlayerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetPlanetOfferPlayerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30122
        }
    }

    /** Properties of a C2SS_SendPlanetOfferRecruitment. */
    interface IC2SS_SendPlanetOfferRecruitment {

        /** C2SS_SendPlanetOfferRecruitment type */
        type?: (number|null);

        /** C2SS_SendPlanetOfferRecruitment wordsId */
        wordsId?: (number[]|null);
    }

    /** Represents a C2SS_SendPlanetOfferRecruitment. */
    class C2SS_SendPlanetOfferRecruitment implements IC2SS_SendPlanetOfferRecruitment {

        /**
         * Constructs a new C2SS_SendPlanetOfferRecruitment.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_SendPlanetOfferRecruitment);

        /** C2SS_SendPlanetOfferRecruitment type. */
        public type: number;

        /** C2SS_SendPlanetOfferRecruitment wordsId. */
        public wordsId: number[];

        /**
         * Encodes the specified C2SS_SendPlanetOfferRecruitment message. Does not implicitly {@link Client2Server.C2SS_SendPlanetOfferRecruitment.verify|verify} messages.
         * @param m C2SS_SendPlanetOfferRecruitment message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_SendPlanetOfferRecruitment, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_SendPlanetOfferRecruitment {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30123
        }
    }

    /** Properties of a C2SS_SendPlanetOffer. */
    interface IC2SS_SendPlanetOffer {

        /** C2SS_SendPlanetOffer id */
        id?: (string|null);
    }

    /** Represents a C2SS_SendPlanetOffer. */
    class C2SS_SendPlanetOffer implements IC2SS_SendPlanetOffer {

        /**
         * Constructs a new C2SS_SendPlanetOffer.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_SendPlanetOffer);

        /** C2SS_SendPlanetOffer id. */
        public id: string;

        /**
         * Encodes the specified C2SS_SendPlanetOffer message. Does not implicitly {@link Client2Server.C2SS_SendPlanetOffer.verify|verify} messages.
         * @param m C2SS_SendPlanetOffer message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_SendPlanetOffer, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_SendPlanetOffer {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30124
        }
    }

    /** Properties of a C2SS_GetPlanetOfferPlanetInfoFromMail. */
    interface IC2SS_GetPlanetOfferPlanetInfoFromMail {

        /** C2SS_GetPlanetOfferPlanetInfoFromMail id */
        id?: (string|null);
    }

    /** Represents a C2SS_GetPlanetOfferPlanetInfoFromMail. */
    class C2SS_GetPlanetOfferPlanetInfoFromMail implements IC2SS_GetPlanetOfferPlanetInfoFromMail {

        /**
         * Constructs a new C2SS_GetPlanetOfferPlanetInfoFromMail.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetPlanetOfferPlanetInfoFromMail);

        /** C2SS_GetPlanetOfferPlanetInfoFromMail id. */
        public id: string;

        /**
         * Encodes the specified C2SS_GetPlanetOfferPlanetInfoFromMail message. Does not implicitly {@link Client2Server.C2SS_GetPlanetOfferPlanetInfoFromMail.verify|verify} messages.
         * @param m C2SS_GetPlanetOfferPlanetInfoFromMail message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetPlanetOfferPlanetInfoFromMail, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetPlanetOfferPlanetInfoFromMail {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30125
        }
    }

    /** Properties of a C2SS_GetPlanetOffers. */
    interface IC2SS_GetPlanetOffers {

        /** C2SS_GetPlanetOffers timestamps */
        timestamps?: (number|null);
    }

    /** Represents a C2SS_GetPlanetOffers. */
    class C2SS_GetPlanetOffers implements IC2SS_GetPlanetOffers {

        /**
         * Constructs a new C2SS_GetPlanetOffers.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetPlanetOffers);

        /** C2SS_GetPlanetOffers timestamps. */
        public timestamps: number;

        /**
         * Encodes the specified C2SS_GetPlanetOffers message. Does not implicitly {@link Client2Server.C2SS_GetPlanetOffers.verify|verify} messages.
         * @param m C2SS_GetPlanetOffers message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetPlanetOffers, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetPlanetOffers {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30126
        }
    }

    /** Properties of a C2SS_SearchFriends. */
    interface IC2SS_SearchFriends {

        /** C2SS_SearchFriends serialNumber */
        serialNumber?: (string|null);
    }

    /** Represents a C2SS_SearchFriends. */
    class C2SS_SearchFriends implements IC2SS_SearchFriends {

        /**
         * Constructs a new C2SS_SearchFriends.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_SearchFriends);

        /** C2SS_SearchFriends serialNumber. */
        public serialNumber: string;

        /**
         * Encodes the specified C2SS_SearchFriends message. Does not implicitly {@link Client2Server.C2SS_SearchFriends.verify|verify} messages.
         * @param m C2SS_SearchFriends message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_SearchFriends, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_SearchFriends {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30127
        }
    }

    /** Properties of a C2FS_TopSettingFriend. */
    interface IC2FS_TopSettingFriend {

        /** C2FS_TopSettingFriend fid */
        fid?: (string|null);
    }

    /** Represents a C2FS_TopSettingFriend. */
    class C2FS_TopSettingFriend implements IC2FS_TopSettingFriend {

        /**
         * Constructs a new C2FS_TopSettingFriend.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_TopSettingFriend);

        /** C2FS_TopSettingFriend fid. */
        public fid: string;

        /**
         * Encodes the specified C2FS_TopSettingFriend message. Does not implicitly {@link Client2Server.C2FS_TopSettingFriend.verify|verify} messages.
         * @param m C2FS_TopSettingFriend message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_TopSettingFriend, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_TopSettingFriend {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30128
        }
    }

    /** Properties of a C2FS_GetApplyList. */
    interface IC2FS_GetApplyList {
    }

    /** Represents a C2FS_GetApplyList. */
    class C2FS_GetApplyList implements IC2FS_GetApplyList {

        /**
         * Constructs a new C2FS_GetApplyList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_GetApplyList);

        /**
         * Encodes the specified C2FS_GetApplyList message. Does not implicitly {@link Client2Server.C2FS_GetApplyList.verify|verify} messages.
         * @param m C2FS_GetApplyList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_GetApplyList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_GetApplyList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30129
        }
    }

    /** Properties of a C2FS_HandleApply. */
    interface IC2FS_HandleApply {

        /** C2FS_HandleApply approvalStatus */
        approvalStatus?: (number|null);

        /** C2FS_HandleApply fid */
        fid?: (string|null);
    }

    /** Represents a C2FS_HandleApply. */
    class C2FS_HandleApply implements IC2FS_HandleApply {

        /**
         * Constructs a new C2FS_HandleApply.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_HandleApply);

        /** C2FS_HandleApply approvalStatus. */
        public approvalStatus: number;

        /** C2FS_HandleApply fid. */
        public fid: string;

        /**
         * Encodes the specified C2FS_HandleApply message. Does not implicitly {@link Client2Server.C2FS_HandleApply.verify|verify} messages.
         * @param m C2FS_HandleApply message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_HandleApply, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_HandleApply {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30130
        }

        /** ApproveEnum enum. */
        enum ApproveEnum {
            Default = 0,
            Agree = 1,
            DisAgree = 2
        }
    }

    /** Properties of a C2FS_RecommendFriends. */
    interface IC2FS_RecommendFriends {
    }

    /** Represents a C2FS_RecommendFriends. */
    class C2FS_RecommendFriends implements IC2FS_RecommendFriends {

        /**
         * Constructs a new C2FS_RecommendFriends.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_RecommendFriends);

        /**
         * Encodes the specified C2FS_RecommendFriends message. Does not implicitly {@link Client2Server.C2FS_RecommendFriends.verify|verify} messages.
         * @param m C2FS_RecommendFriends message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_RecommendFriends, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_RecommendFriends {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30131
        }
    }

    /** Properties of a C2FS_GetFriendList. */
    interface IC2FS_GetFriendList {
    }

    /** Represents a C2FS_GetFriendList. */
    class C2FS_GetFriendList implements IC2FS_GetFriendList {

        /**
         * Constructs a new C2FS_GetFriendList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_GetFriendList);

        /**
         * Encodes the specified C2FS_GetFriendList message. Does not implicitly {@link Client2Server.C2FS_GetFriendList.verify|verify} messages.
         * @param m C2FS_GetFriendList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_GetFriendList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_GetFriendList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30132
        }
    }

    /** Properties of a C2FS_AddFriend. */
    interface IC2FS_AddFriend {

        /** C2FS_AddFriend fid */
        fid?: (string|null);
    }

    /** Represents a C2FS_AddFriend. */
    class C2FS_AddFriend implements IC2FS_AddFriend {

        /**
         * Constructs a new C2FS_AddFriend.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_AddFriend);

        /** C2FS_AddFriend fid. */
        public fid: string;

        /**
         * Encodes the specified C2FS_AddFriend message. Does not implicitly {@link Client2Server.C2FS_AddFriend.verify|verify} messages.
         * @param m C2FS_AddFriend message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_AddFriend, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_AddFriend {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30133
        }
    }

    /** Properties of a C2FS_RemoveFriend. */
    interface IC2FS_RemoveFriend {

        /** C2FS_RemoveFriend fid */
        fid?: (string|null);
    }

    /** Represents a C2FS_RemoveFriend. */
    class C2FS_RemoveFriend implements IC2FS_RemoveFriend {

        /**
         * Constructs a new C2FS_RemoveFriend.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_RemoveFriend);

        /** C2FS_RemoveFriend fid. */
        public fid: string;

        /**
         * Encodes the specified C2FS_RemoveFriend message. Does not implicitly {@link Client2Server.C2FS_RemoveFriend.verify|verify} messages.
         * @param m C2FS_RemoveFriend message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_RemoveFriend, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_RemoveFriend {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30134
        }
    }

    /** Properties of a C2PS_ClaimScreenRecordingAward. */
    interface IC2PS_ClaimScreenRecordingAward {

        /** C2PS_ClaimScreenRecordingAward planetCoinNum */
        planetCoinNum?: (number|null);
    }

    /** Represents a C2PS_ClaimScreenRecordingAward. */
    class C2PS_ClaimScreenRecordingAward implements IC2PS_ClaimScreenRecordingAward {

        /**
         * Constructs a new C2PS_ClaimScreenRecordingAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimScreenRecordingAward);

        /** C2PS_ClaimScreenRecordingAward planetCoinNum. */
        public planetCoinNum: number;

        /**
         * Encodes the specified C2PS_ClaimScreenRecordingAward message. Does not implicitly {@link Client2Server.C2PS_ClaimScreenRecordingAward.verify|verify} messages.
         * @param m C2PS_ClaimScreenRecordingAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimScreenRecordingAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimScreenRecordingAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30135
        }
    }

    /** Properties of a C2LS_ClaimResigningBonus. */
    interface IC2LS_ClaimResigningBonus {

        /** C2LS_ClaimResigningBonus days */
        days?: (number|null);
    }

    /** Represents a C2LS_ClaimResigningBonus. */
    class C2LS_ClaimResigningBonus implements IC2LS_ClaimResigningBonus {

        /**
         * Constructs a new C2LS_ClaimResigningBonus.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimResigningBonus);

        /** C2LS_ClaimResigningBonus days. */
        public days: number;

        /**
         * Encodes the specified C2LS_ClaimResigningBonus message. Does not implicitly {@link Client2Server.C2LS_ClaimResigningBonus.verify|verify} messages.
         * @param m C2LS_ClaimResigningBonus message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimResigningBonus, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimResigningBonus {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30136
        }
    }

    /** Properties of a C2LS_ClaimRaceCarReward. */
    interface IC2LS_ClaimRaceCarReward {

        /** C2LS_ClaimRaceCarReward awardId */
        awardId?: (number|null);
    }

    /** Represents a C2LS_ClaimRaceCarReward. */
    class C2LS_ClaimRaceCarReward implements IC2LS_ClaimRaceCarReward {

        /**
         * Constructs a new C2LS_ClaimRaceCarReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimRaceCarReward);

        /** C2LS_ClaimRaceCarReward awardId. */
        public awardId: number;

        /**
         * Encodes the specified C2LS_ClaimRaceCarReward message. Does not implicitly {@link Client2Server.C2LS_ClaimRaceCarReward.verify|verify} messages.
         * @param m C2LS_ClaimRaceCarReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimRaceCarReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimRaceCarReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30137
        }
    }

    /** Properties of a C2LS_ClaimRaceCarRankReward. */
    interface IC2LS_ClaimRaceCarRankReward {
    }

    /** Represents a C2LS_ClaimRaceCarRankReward. */
    class C2LS_ClaimRaceCarRankReward implements IC2LS_ClaimRaceCarRankReward {

        /**
         * Constructs a new C2LS_ClaimRaceCarRankReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimRaceCarRankReward);

        /**
         * Encodes the specified C2LS_ClaimRaceCarRankReward message. Does not implicitly {@link Client2Server.C2LS_ClaimRaceCarRankReward.verify|verify} messages.
         * @param m C2LS_ClaimRaceCarRankReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimRaceCarRankReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimRaceCarRankReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30138
        }
    }

    /** Properties of a C2LS_ClaimRaceCarMissionReward. */
    interface IC2LS_ClaimRaceCarMissionReward {

        /** C2LS_ClaimRaceCarMissionReward missionId */
        missionId?: (number|null);
    }

    /** Represents a C2LS_ClaimRaceCarMissionReward. */
    class C2LS_ClaimRaceCarMissionReward implements IC2LS_ClaimRaceCarMissionReward {

        /**
         * Constructs a new C2LS_ClaimRaceCarMissionReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimRaceCarMissionReward);

        /** C2LS_ClaimRaceCarMissionReward missionId. */
        public missionId: number;

        /**
         * Encodes the specified C2LS_ClaimRaceCarMissionReward message. Does not implicitly {@link Client2Server.C2LS_ClaimRaceCarMissionReward.verify|verify} messages.
         * @param m C2LS_ClaimRaceCarMissionReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimRaceCarMissionReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimRaceCarMissionReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30139
        }
    }

    /** Properties of a C2SS_SubmitRedeemCode. */
    interface IC2SS_SubmitRedeemCode {

        /** C2SS_SubmitRedeemCode code */
        code?: (string|null);
    }

    /** Represents a C2SS_SubmitRedeemCode. */
    class C2SS_SubmitRedeemCode implements IC2SS_SubmitRedeemCode {

        /**
         * Constructs a new C2SS_SubmitRedeemCode.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_SubmitRedeemCode);

        /** C2SS_SubmitRedeemCode code. */
        public code: string;

        /**
         * Encodes the specified C2SS_SubmitRedeemCode message. Does not implicitly {@link Client2Server.C2SS_SubmitRedeemCode.verify|verify} messages.
         * @param m C2SS_SubmitRedeemCode message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_SubmitRedeemCode, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_SubmitRedeemCode {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30140
        }
    }

    /** Properties of a C2LS_GetSeasonAwardInfo. */
    interface IC2LS_GetSeasonAwardInfo {

        /** C2LS_GetSeasonAwardInfo season */
        season?: (number|null);
    }

    /** Represents a C2LS_GetSeasonAwardInfo. */
    class C2LS_GetSeasonAwardInfo implements IC2LS_GetSeasonAwardInfo {

        /**
         * Constructs a new C2LS_GetSeasonAwardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetSeasonAwardInfo);

        /** C2LS_GetSeasonAwardInfo season. */
        public season: number;

        /**
         * Encodes the specified C2LS_GetSeasonAwardInfo message. Does not implicitly {@link Client2Server.C2LS_GetSeasonAwardInfo.verify|verify} messages.
         * @param m C2LS_GetSeasonAwardInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetSeasonAwardInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetSeasonAwardInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30141
        }
    }

    /** Properties of a C2LS_UpdateRadishNum. */
    interface IC2LS_UpdateRadishNum {

        /** C2LS_UpdateRadishNum season */
        season?: (number|null);

        /** C2LS_UpdateRadishNum radishNum */
        radishNum?: (number|null);
    }

    /** Represents a C2LS_UpdateRadishNum. */
    class C2LS_UpdateRadishNum implements IC2LS_UpdateRadishNum {

        /**
         * Constructs a new C2LS_UpdateRadishNum.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UpdateRadishNum);

        /** C2LS_UpdateRadishNum season. */
        public season: number;

        /** C2LS_UpdateRadishNum radishNum. */
        public radishNum: number;

        /**
         * Encodes the specified C2LS_UpdateRadishNum message. Does not implicitly {@link Client2Server.C2LS_UpdateRadishNum.verify|verify} messages.
         * @param m C2LS_UpdateRadishNum message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UpdateRadishNum, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UpdateRadishNum {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30142
        }
    }

    /** Properties of a C2SS_GetSeed. */
    interface IC2SS_GetSeed {

        /** C2SS_GetSeed seed */
        seed?: (string|null);
    }

    /** Represents a C2SS_GetSeed. */
    class C2SS_GetSeed implements IC2SS_GetSeed {

        /**
         * Constructs a new C2SS_GetSeed.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetSeed);

        /** C2SS_GetSeed seed. */
        public seed: string;

        /**
         * Encodes the specified C2SS_GetSeed message. Does not implicitly {@link Client2Server.C2SS_GetSeed.verify|verify} messages.
         * @param m C2SS_GetSeed message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetSeed, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetSeed {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30143
        }
    }

    /** Properties of a C2LS_GetCardModuleInfo. */
    interface IC2LS_GetCardModuleInfo {
    }

    /** Represents a C2LS_GetCardModuleInfo. */
    class C2LS_GetCardModuleInfo implements IC2LS_GetCardModuleInfo {

        /**
         * Constructs a new C2LS_GetCardModuleInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetCardModuleInfo);

        /**
         * Encodes the specified C2LS_GetCardModuleInfo message. Does not implicitly {@link Client2Server.C2LS_GetCardModuleInfo.verify|verify} messages.
         * @param m C2LS_GetCardModuleInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetCardModuleInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetCardModuleInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30144
        }
    }

    /** Properties of a C2LS_SendCard. */
    interface IC2LS_SendCard {

        /** C2LS_SendCard fid */
        fid?: (string|null);

        /** C2LS_SendCard cardId */
        cardId?: (number|null);
    }

    /** Represents a C2LS_SendCard. */
    class C2LS_SendCard implements IC2LS_SendCard {

        /**
         * Constructs a new C2LS_SendCard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SendCard);

        /** C2LS_SendCard fid. */
        public fid: string;

        /** C2LS_SendCard cardId. */
        public cardId: number;

        /**
         * Encodes the specified C2LS_SendCard message. Does not implicitly {@link Client2Server.C2LS_SendCard.verify|verify} messages.
         * @param m C2LS_SendCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SendCard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SendCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30145
        }
    }

    /** Properties of a C2LS_GetCardGiftList. */
    interface IC2LS_GetCardGiftList {
    }

    /** Represents a C2LS_GetCardGiftList. */
    class C2LS_GetCardGiftList implements IC2LS_GetCardGiftList {

        /**
         * Constructs a new C2LS_GetCardGiftList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetCardGiftList);

        /**
         * Encodes the specified C2LS_GetCardGiftList message. Does not implicitly {@link Client2Server.C2LS_GetCardGiftList.verify|verify} messages.
         * @param m C2LS_GetCardGiftList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetCardGiftList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetCardGiftList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30146
        }
    }

    /** Properties of a C2LS_ReceiveCard. */
    interface IC2LS_ReceiveCard {

        /** C2LS_ReceiveCard giftId */
        giftId?: (string|null);
    }

    /** Represents a C2LS_ReceiveCard. */
    class C2LS_ReceiveCard implements IC2LS_ReceiveCard {

        /**
         * Constructs a new C2LS_ReceiveCard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ReceiveCard);

        /** C2LS_ReceiveCard giftId. */
        public giftId: string;

        /**
         * Encodes the specified C2LS_ReceiveCard message. Does not implicitly {@link Client2Server.C2LS_ReceiveCard.verify|verify} messages.
         * @param m C2LS_ReceiveCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ReceiveCard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ReceiveCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30147
        }
    }

    /** Properties of a C2LS_ExchangeRewardByCardBagId. */
    interface IC2LS_ExchangeRewardByCardBagId {

        /** C2LS_ExchangeRewardByCardBagId bagId */
        bagId?: (number|null);
    }

    /** Represents a C2LS_ExchangeRewardByCardBagId. */
    class C2LS_ExchangeRewardByCardBagId implements IC2LS_ExchangeRewardByCardBagId {

        /**
         * Constructs a new C2LS_ExchangeRewardByCardBagId.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ExchangeRewardByCardBagId);

        /** C2LS_ExchangeRewardByCardBagId bagId. */
        public bagId: number;

        /**
         * Encodes the specified C2LS_ExchangeRewardByCardBagId message. Does not implicitly {@link Client2Server.C2LS_ExchangeRewardByCardBagId.verify|verify} messages.
         * @param m C2LS_ExchangeRewardByCardBagId message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ExchangeRewardByCardBagId, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ExchangeRewardByCardBagId {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30148
        }
    }

    /** Properties of a C2SS_GameGiveUp. */
    interface IC2SS_GameGiveUp {

        /** C2SS_GameGiveUp gameMode */
        gameMode?: (number|null);

        /** C2SS_GameGiveUp seed */
        seed?: (string|null);
    }

    /** Represents a C2SS_GameGiveUp. */
    class C2SS_GameGiveUp implements IC2SS_GameGiveUp {

        /**
         * Constructs a new C2SS_GameGiveUp.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GameGiveUp);

        /** C2SS_GameGiveUp gameMode. */
        public gameMode: number;

        /** C2SS_GameGiveUp seed. */
        public seed: string;

        /**
         * Encodes the specified C2SS_GameGiveUp message. Does not implicitly {@link Client2Server.C2SS_GameGiveUp.verify|verify} messages.
         * @param m C2SS_GameGiveUp message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GameGiveUp, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GameGiveUp {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30149
        }
    }

    /** Properties of a C2LS_GetReferralAward. */
    interface IC2LS_GetReferralAward {

        /** C2LS_GetReferralAward referralId */
        referralId?: (number|null);
    }

    /** Represents a C2LS_GetReferralAward. */
    class C2LS_GetReferralAward implements IC2LS_GetReferralAward {

        /**
         * Constructs a new C2LS_GetReferralAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetReferralAward);

        /** C2LS_GetReferralAward referralId. */
        public referralId: number;

        /**
         * Encodes the specified C2LS_GetReferralAward message. Does not implicitly {@link Client2Server.C2LS_GetReferralAward.verify|verify} messages.
         * @param m C2LS_GetReferralAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetReferralAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetReferralAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30150
        }
    }

    /** Properties of a C2LS_ShareRequestForCard. */
    interface IC2LS_ShareRequestForCard {

        /** C2LS_ShareRequestForCard cardId */
        cardId?: (number|null);
    }

    /** Represents a C2LS_ShareRequestForCard. */
    class C2LS_ShareRequestForCard implements IC2LS_ShareRequestForCard {

        /**
         * Constructs a new C2LS_ShareRequestForCard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ShareRequestForCard);

        /** C2LS_ShareRequestForCard cardId. */
        public cardId: number;

        /**
         * Encodes the specified C2LS_ShareRequestForCard message. Does not implicitly {@link Client2Server.C2LS_ShareRequestForCard.verify|verify} messages.
         * @param m C2LS_ShareRequestForCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ShareRequestForCard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ShareRequestForCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30151
        }
    }

    /** Properties of a C2LS_ShareToSendCard. */
    interface IC2LS_ShareToSendCard {

        /** C2LS_ShareToSendCard shareLinkUuid */
        shareLinkUuid?: (string|null);
    }

    /** Represents a C2LS_ShareToSendCard. */
    class C2LS_ShareToSendCard implements IC2LS_ShareToSendCard {

        /**
         * Constructs a new C2LS_ShareToSendCard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ShareToSendCard);

        /** C2LS_ShareToSendCard shareLinkUuid. */
        public shareLinkUuid: string;

        /**
         * Encodes the specified C2LS_ShareToSendCard message. Does not implicitly {@link Client2Server.C2LS_ShareToSendCard.verify|verify} messages.
         * @param m C2LS_ShareToSendCard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ShareToSendCard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ShareToSendCard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30152
        }
    }

    /** Properties of a C2PS_DragonBoatFurnitureVoucher. */
    interface IC2PS_DragonBoatFurnitureVoucher {
    }

    /** Represents a C2PS_DragonBoatFurnitureVoucher. */
    class C2PS_DragonBoatFurnitureVoucher implements IC2PS_DragonBoatFurnitureVoucher {

        /**
         * Constructs a new C2PS_DragonBoatFurnitureVoucher.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_DragonBoatFurnitureVoucher);

        /**
         * Encodes the specified C2PS_DragonBoatFurnitureVoucher message. Does not implicitly {@link Client2Server.C2PS_DragonBoatFurnitureVoucher.verify|verify} messages.
         * @param m C2PS_DragonBoatFurnitureVoucher message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_DragonBoatFurnitureVoucher, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_DragonBoatFurnitureVoucher {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30153
        }
    }

    /** Properties of a C2SS_AliFarmUploadCount. */
    interface IC2SS_AliFarmUploadCount {

        /** C2SS_AliFarmUploadCount count */
        count?: (number|null);

        /** C2SS_AliFarmUploadCount actionChannel */
        actionChannel?: (string|null);
    }

    /** Represents a C2SS_AliFarmUploadCount. */
    class C2SS_AliFarmUploadCount implements IC2SS_AliFarmUploadCount {

        /**
         * Constructs a new C2SS_AliFarmUploadCount.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_AliFarmUploadCount);

        /** C2SS_AliFarmUploadCount count. */
        public count: number;

        /** C2SS_AliFarmUploadCount actionChannel. */
        public actionChannel: string;

        /**
         * Encodes the specified C2SS_AliFarmUploadCount message. Does not implicitly {@link Client2Server.C2SS_AliFarmUploadCount.verify|verify} messages.
         * @param m C2SS_AliFarmUploadCount message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_AliFarmUploadCount, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_AliFarmUploadCount {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30154
        }
    }

    /** EPlanetGameType enum. */
    enum EPlanetGameType {
        InvalidType = 0,
        MoveBlock = 1,
        Mahjong = 2,
        EatGrass = 3,
        StackCard = 4
    }

    /** Properties of a C2PS_AskStartGame. */
    interface IC2PS_AskStartGame {

        /** C2PS_AskStartGame gameType */
        gameType?: (Client2Server.EPlanetGameType|null);

        /** C2PS_AskStartGame version */
        version?: (number|null);

        /** C2PS_AskStartGame platform */
        platform?: (Client2Server.EAccountPlatform|null);
    }

    /** Represents a C2PS_AskStartGame. */
    class C2PS_AskStartGame implements IC2PS_AskStartGame {

        /**
         * Constructs a new C2PS_AskStartGame.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AskStartGame);

        /** C2PS_AskStartGame gameType. */
        public gameType: Client2Server.EPlanetGameType;

        /** C2PS_AskStartGame version. */
        public version: number;

        /** C2PS_AskStartGame platform. */
        public platform: Client2Server.EAccountPlatform;

        /**
         * Encodes the specified C2PS_AskStartGame message. Does not implicitly {@link Client2Server.C2PS_AskStartGame.verify|verify} messages.
         * @param m C2PS_AskStartGame message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AskStartGame, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AskStartGame {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30155
        }
    }

    /** Properties of a C2PS_AskEndGame. */
    interface IC2PS_AskEndGame {

        /** C2PS_AskEndGame gameType */
        gameType?: (Client2Server.EPlanetGameType|null);

        /** C2PS_AskEndGame version */
        version?: (number|null);

        /** C2PS_AskEndGame matchData */
        matchData?: (string|null);
    }

    /** Represents a C2PS_AskEndGame. */
    class C2PS_AskEndGame implements IC2PS_AskEndGame {

        /**
         * Constructs a new C2PS_AskEndGame.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AskEndGame);

        /** C2PS_AskEndGame gameType. */
        public gameType: Client2Server.EPlanetGameType;

        /** C2PS_AskEndGame version. */
        public version: number;

        /** C2PS_AskEndGame matchData. */
        public matchData: string;

        /**
         * Encodes the specified C2PS_AskEndGame message. Does not implicitly {@link Client2Server.C2PS_AskEndGame.verify|verify} messages.
         * @param m C2PS_AskEndGame message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AskEndGame, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AskEndGame {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30156
        }
    }

    /** Properties of a C2PS_AskEndGame_Encrypt. */
    interface IC2PS_AskEndGame_Encrypt {

        /** C2PS_AskEndGame_Encrypt gameType */
        gameType?: (Client2Server.EPlanetGameType|null);

        /** C2PS_AskEndGame_Encrypt version */
        version?: (number|null);

        /** C2PS_AskEndGame_Encrypt matchData */
        matchData?: (string|null);
    }

    /** Represents a C2PS_AskEndGame_Encrypt. */
    class C2PS_AskEndGame_Encrypt implements IC2PS_AskEndGame_Encrypt {

        /**
         * Constructs a new C2PS_AskEndGame_Encrypt.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AskEndGame_Encrypt);

        /** C2PS_AskEndGame_Encrypt gameType. */
        public gameType: Client2Server.EPlanetGameType;

        /** C2PS_AskEndGame_Encrypt version. */
        public version: number;

        /** C2PS_AskEndGame_Encrypt matchData. */
        public matchData: string;

        /**
         * Encodes the specified C2PS_AskEndGame_Encrypt message. Does not implicitly {@link Client2Server.C2PS_AskEndGame_Encrypt.verify|verify} messages.
         * @param m C2PS_AskEndGame_Encrypt message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AskEndGame_Encrypt, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AskEndGame_Encrypt {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30157
        }
    }

    /** Properties of a C2PS_GetStackCardGameInfo. */
    interface IC2PS_GetStackCardGameInfo {
    }

    /** Represents a C2PS_GetStackCardGameInfo. */
    class C2PS_GetStackCardGameInfo implements IC2PS_GetStackCardGameInfo {

        /**
         * Constructs a new C2PS_GetStackCardGameInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetStackCardGameInfo);

        /**
         * Encodes the specified C2PS_GetStackCardGameInfo message. Does not implicitly {@link Client2Server.C2PS_GetStackCardGameInfo.verify|verify} messages.
         * @param m C2PS_GetStackCardGameInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetStackCardGameInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetStackCardGameInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30158
        }
    }

    /** Properties of a C2LS_GetAnniversaryFullServerAward. */
    interface IC2LS_GetAnniversaryFullServerAward {

        /** C2LS_GetAnniversaryFullServerAward level */
        level?: (number|null);

        /** C2LS_GetAnniversaryFullServerAward totalNutNum */
        totalNutNum?: (number|null);
    }

    /** Represents a C2LS_GetAnniversaryFullServerAward. */
    class C2LS_GetAnniversaryFullServerAward implements IC2LS_GetAnniversaryFullServerAward {

        /**
         * Constructs a new C2LS_GetAnniversaryFullServerAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetAnniversaryFullServerAward);

        /** C2LS_GetAnniversaryFullServerAward level. */
        public level: number;

        /** C2LS_GetAnniversaryFullServerAward totalNutNum. */
        public totalNutNum: number;

        /**
         * Encodes the specified C2LS_GetAnniversaryFullServerAward message. Does not implicitly {@link Client2Server.C2LS_GetAnniversaryFullServerAward.verify|verify} messages.
         * @param m C2LS_GetAnniversaryFullServerAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetAnniversaryFullServerAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetAnniversaryFullServerAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30159
        }
    }

    /** Properties of a C2LS_GetAnniversaryContributeAward. */
    interface IC2LS_GetAnniversaryContributeAward {

        /** C2LS_GetAnniversaryContributeAward level */
        level?: (number|null);
    }

    /** Represents a C2LS_GetAnniversaryContributeAward. */
    class C2LS_GetAnniversaryContributeAward implements IC2LS_GetAnniversaryContributeAward {

        /**
         * Constructs a new C2LS_GetAnniversaryContributeAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetAnniversaryContributeAward);

        /** C2LS_GetAnniversaryContributeAward level. */
        public level: number;

        /**
         * Encodes the specified C2LS_GetAnniversaryContributeAward message. Does not implicitly {@link Client2Server.C2LS_GetAnniversaryContributeAward.verify|verify} messages.
         * @param m C2LS_GetAnniversaryContributeAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetAnniversaryContributeAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetAnniversaryContributeAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30160
        }
    }

    /** Properties of a C2LS_GetAnniversaryAwardConfigData. */
    interface IC2LS_GetAnniversaryAwardConfigData {
    }

    /** Represents a C2LS_GetAnniversaryAwardConfigData. */
    class C2LS_GetAnniversaryAwardConfigData implements IC2LS_GetAnniversaryAwardConfigData {

        /**
         * Constructs a new C2LS_GetAnniversaryAwardConfigData.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetAnniversaryAwardConfigData);

        /**
         * Encodes the specified C2LS_GetAnniversaryAwardConfigData message. Does not implicitly {@link Client2Server.C2LS_GetAnniversaryAwardConfigData.verify|verify} messages.
         * @param m C2LS_GetAnniversaryAwardConfigData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetAnniversaryAwardConfigData, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetAnniversaryAwardConfigData {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30161
        }
    }

    /** Properties of a C2LS_GetUserAnniversaryInfo. */
    interface IC2LS_GetUserAnniversaryInfo {
    }

    /** Represents a C2LS_GetUserAnniversaryInfo. */
    class C2LS_GetUserAnniversaryInfo implements IC2LS_GetUserAnniversaryInfo {

        /**
         * Constructs a new C2LS_GetUserAnniversaryInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetUserAnniversaryInfo);

        /**
         * Encodes the specified C2LS_GetUserAnniversaryInfo message. Does not implicitly {@link Client2Server.C2LS_GetUserAnniversaryInfo.verify|verify} messages.
         * @param m C2LS_GetUserAnniversaryInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetUserAnniversaryInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetUserAnniversaryInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30162
        }
    }

    /** Properties of a C2LS_CelebrationNutSourceInfo. */
    interface IC2LS_CelebrationNutSourceInfo {
    }

    /** Represents a C2LS_CelebrationNutSourceInfo. */
    class C2LS_CelebrationNutSourceInfo implements IC2LS_CelebrationNutSourceInfo {

        /**
         * Constructs a new C2LS_CelebrationNutSourceInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CelebrationNutSourceInfo);

        /**
         * Encodes the specified C2LS_CelebrationNutSourceInfo message. Does not implicitly {@link Client2Server.C2LS_CelebrationNutSourceInfo.verify|verify} messages.
         * @param m C2LS_CelebrationNutSourceInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CelebrationNutSourceInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CelebrationNutSourceInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30163
        }
    }

    /** Properties of a C2LS_UnLockBlockPlan. */
    interface IC2LS_UnLockBlockPlan {
    }

    /** Represents a C2LS_UnLockBlockPlan. */
    class C2LS_UnLockBlockPlan implements IC2LS_UnLockBlockPlan {

        /**
         * Constructs a new C2LS_UnLockBlockPlan.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UnLockBlockPlan);

        /**
         * Encodes the specified C2LS_UnLockBlockPlan message. Does not implicitly {@link Client2Server.C2LS_UnLockBlockPlan.verify|verify} messages.
         * @param m C2LS_UnLockBlockPlan message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UnLockBlockPlan, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UnLockBlockPlan {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30164
        }
    }

    /** Properties of a C2LS_UseBlockPlan. */
    interface IC2LS_UseBlockPlan {

        /** C2LS_UseBlockPlan planIndex */
        planIndex?: (number|null);
    }

    /** Represents a C2LS_UseBlockPlan. */
    class C2LS_UseBlockPlan implements IC2LS_UseBlockPlan {

        /**
         * Constructs a new C2LS_UseBlockPlan.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UseBlockPlan);

        /** C2LS_UseBlockPlan planIndex. */
        public planIndex: number;

        /**
         * Encodes the specified C2LS_UseBlockPlan message. Does not implicitly {@link Client2Server.C2LS_UseBlockPlan.verify|verify} messages.
         * @param m C2LS_UseBlockPlan message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UseBlockPlan, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UseBlockPlan {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30165
        }
    }

    /** Properties of a C2LS_SaveBlockPlan. */
    interface IC2LS_SaveBlockPlan {

        /** C2LS_SaveBlockPlan planIndex */
        planIndex?: (number|null);
    }

    /** Represents a C2LS_SaveBlockPlan. */
    class C2LS_SaveBlockPlan implements IC2LS_SaveBlockPlan {

        /**
         * Constructs a new C2LS_SaveBlockPlan.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SaveBlockPlan);

        /** C2LS_SaveBlockPlan planIndex. */
        public planIndex: number;

        /**
         * Encodes the specified C2LS_SaveBlockPlan message. Does not implicitly {@link Client2Server.C2LS_SaveBlockPlan.verify|verify} messages.
         * @param m C2LS_SaveBlockPlan message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SaveBlockPlan, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SaveBlockPlan {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30166
        }
    }

    /** Properties of a C2LS_GetBlockPlanList. */
    interface IC2LS_GetBlockPlanList {
    }

    /** Represents a C2LS_GetBlockPlanList. */
    class C2LS_GetBlockPlanList implements IC2LS_GetBlockPlanList {

        /**
         * Constructs a new C2LS_GetBlockPlanList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetBlockPlanList);

        /**
         * Encodes the specified C2LS_GetBlockPlanList message. Does not implicitly {@link Client2Server.C2LS_GetBlockPlanList.verify|verify} messages.
         * @param m C2LS_GetBlockPlanList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetBlockPlanList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetBlockPlanList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30167
        }
    }

    /** Properties of a C2LS_RemoveBlockPlan. */
    interface IC2LS_RemoveBlockPlan {

        /** C2LS_RemoveBlockPlan planIndex */
        planIndex?: (number|null);
    }

    /** Represents a C2LS_RemoveBlockPlan. */
    class C2LS_RemoveBlockPlan implements IC2LS_RemoveBlockPlan {

        /**
         * Constructs a new C2LS_RemoveBlockPlan.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_RemoveBlockPlan);

        /** C2LS_RemoveBlockPlan planIndex. */
        public planIndex: number;

        /**
         * Encodes the specified C2LS_RemoveBlockPlan message. Does not implicitly {@link Client2Server.C2LS_RemoveBlockPlan.verify|verify} messages.
         * @param m C2LS_RemoveBlockPlan message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_RemoveBlockPlan, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_RemoveBlockPlan {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30168
        }
    }

    /** Properties of a C2LS_GetJumpInfo. */
    interface IC2LS_GetJumpInfo {

        /** C2LS_GetJumpInfo game */
        game?: (number|null);
    }

    /** Represents a C2LS_GetJumpInfo. */
    class C2LS_GetJumpInfo implements IC2LS_GetJumpInfo {

        /**
         * Constructs a new C2LS_GetJumpInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetJumpInfo);

        /** C2LS_GetJumpInfo game. */
        public game: number;

        /**
         * Encodes the specified C2LS_GetJumpInfo message. Does not implicitly {@link Client2Server.C2LS_GetJumpInfo.verify|verify} messages.
         * @param m C2LS_GetJumpInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetJumpInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetJumpInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30169
        }
    }

    /** Properties of a C2LS_ClaimJumpReward. */
    interface IC2LS_ClaimJumpReward {

        /** C2LS_ClaimJumpReward missionId */
        missionId?: (number|null);

        /** C2LS_ClaimJumpReward paramIndex */
        paramIndex?: (number|null);
    }

    /** Represents a C2LS_ClaimJumpReward. */
    class C2LS_ClaimJumpReward implements IC2LS_ClaimJumpReward {

        /**
         * Constructs a new C2LS_ClaimJumpReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimJumpReward);

        /** C2LS_ClaimJumpReward missionId. */
        public missionId: number;

        /** C2LS_ClaimJumpReward paramIndex. */
        public paramIndex: number;

        /**
         * Encodes the specified C2LS_ClaimJumpReward message. Does not implicitly {@link Client2Server.C2LS_ClaimJumpReward.verify|verify} messages.
         * @param m C2LS_ClaimJumpReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimJumpReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimJumpReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30170
        }
    }

    /** Properties of a C2LS_GetJumpBindCode. */
    interface IC2LS_GetJumpBindCode {

        /** C2LS_GetJumpBindCode game */
        game?: (number|null);
    }

    /** Represents a C2LS_GetJumpBindCode. */
    class C2LS_GetJumpBindCode implements IC2LS_GetJumpBindCode {

        /**
         * Constructs a new C2LS_GetJumpBindCode.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetJumpBindCode);

        /** C2LS_GetJumpBindCode game. */
        public game: number;

        /**
         * Encodes the specified C2LS_GetJumpBindCode message. Does not implicitly {@link Client2Server.C2LS_GetJumpBindCode.verify|verify} messages.
         * @param m C2LS_GetJumpBindCode message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetJumpBindCode, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetJumpBindCode {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30171
        }
    }

    /** Properties of a C2FS_SeenPrivateMsg. */
    interface IC2FS_SeenPrivateMsg {

        /** C2FS_SeenPrivateMsg fid */
        fid?: (string|null);

        /** C2FS_SeenPrivateMsg seenTime */
        seenTime?: (number|null);
    }

    /** Represents a C2FS_SeenPrivateMsg. */
    class C2FS_SeenPrivateMsg implements IC2FS_SeenPrivateMsg {

        /**
         * Constructs a new C2FS_SeenPrivateMsg.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_SeenPrivateMsg);

        /** C2FS_SeenPrivateMsg fid. */
        public fid: string;

        /** C2FS_SeenPrivateMsg seenTime. */
        public seenTime: number;

        /**
         * Encodes the specified C2FS_SeenPrivateMsg message. Does not implicitly {@link Client2Server.C2FS_SeenPrivateMsg.verify|verify} messages.
         * @param m C2FS_SeenPrivateMsg message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_SeenPrivateMsg, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_SeenPrivateMsg {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30172
        }
    }

    /** Properties of a C2FS_GetNotReadInfo. */
    interface IC2FS_GetNotReadInfo {
    }

    /** Represents a C2FS_GetNotReadInfo. */
    class C2FS_GetNotReadInfo implements IC2FS_GetNotReadInfo {

        /**
         * Constructs a new C2FS_GetNotReadInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2FS_GetNotReadInfo);

        /**
         * Encodes the specified C2FS_GetNotReadInfo message. Does not implicitly {@link Client2Server.C2FS_GetNotReadInfo.verify|verify} messages.
         * @param m C2FS_GetNotReadInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2FS_GetNotReadInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2FS_GetNotReadInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30173
        }
    }

    /** Properties of a C2LS_GetNewYearDinnerInfo. */
    interface IC2LS_GetNewYearDinnerInfo {
    }

    /** Represents a C2LS_GetNewYearDinnerInfo. */
    class C2LS_GetNewYearDinnerInfo implements IC2LS_GetNewYearDinnerInfo {

        /**
         * Constructs a new C2LS_GetNewYearDinnerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetNewYearDinnerInfo);

        /**
         * Encodes the specified C2LS_GetNewYearDinnerInfo message. Does not implicitly {@link Client2Server.C2LS_GetNewYearDinnerInfo.verify|verify} messages.
         * @param m C2LS_GetNewYearDinnerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetNewYearDinnerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetNewYearDinnerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30174
        }
    }

    /** Properties of a C2LS_ClaimNewYearDinnerReward. */
    interface IC2LS_ClaimNewYearDinnerReward {
    }

    /** Represents a C2LS_ClaimNewYearDinnerReward. */
    class C2LS_ClaimNewYearDinnerReward implements IC2LS_ClaimNewYearDinnerReward {

        /**
         * Constructs a new C2LS_ClaimNewYearDinnerReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimNewYearDinnerReward);

        /**
         * Encodes the specified C2LS_ClaimNewYearDinnerReward message. Does not implicitly {@link Client2Server.C2LS_ClaimNewYearDinnerReward.verify|verify} messages.
         * @param m C2LS_ClaimNewYearDinnerReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimNewYearDinnerReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimNewYearDinnerReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30175
        }
    }

    /** Properties of a C2LS_NewYearDinnerBookLive. */
    interface IC2LS_NewYearDinnerBookLive {
    }

    /** Represents a C2LS_NewYearDinnerBookLive. */
    class C2LS_NewYearDinnerBookLive implements IC2LS_NewYearDinnerBookLive {

        /**
         * Constructs a new C2LS_NewYearDinnerBookLive.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_NewYearDinnerBookLive);

        /**
         * Encodes the specified C2LS_NewYearDinnerBookLive message. Does not implicitly {@link Client2Server.C2LS_NewYearDinnerBookLive.verify|verify} messages.
         * @param m C2LS_NewYearDinnerBookLive message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_NewYearDinnerBookLive, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_NewYearDinnerBookLive {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30176
        }
    }

    /** Properties of a C2LS_NewYearDinnerFillAddress. */
    interface IC2LS_NewYearDinnerFillAddress {

        /** C2LS_NewYearDinnerFillAddress name */
        name?: (string|null);

        /** C2LS_NewYearDinnerFillAddress address */
        address?: (string|null);

        /** C2LS_NewYearDinnerFillAddress phone */
        phone?: (string|null);
    }

    /** Represents a C2LS_NewYearDinnerFillAddress. */
    class C2LS_NewYearDinnerFillAddress implements IC2LS_NewYearDinnerFillAddress {

        /**
         * Constructs a new C2LS_NewYearDinnerFillAddress.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_NewYearDinnerFillAddress);

        /** C2LS_NewYearDinnerFillAddress name. */
        public name: string;

        /** C2LS_NewYearDinnerFillAddress address. */
        public address: string;

        /** C2LS_NewYearDinnerFillAddress phone. */
        public phone: string;

        /**
         * Encodes the specified C2LS_NewYearDinnerFillAddress message. Does not implicitly {@link Client2Server.C2LS_NewYearDinnerFillAddress.verify|verify} messages.
         * @param m C2LS_NewYearDinnerFillAddress message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_NewYearDinnerFillAddress, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_NewYearDinnerFillAddress {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30177
        }
    }

    /** Properties of a C2LS_GetPayConfig. */
    interface IC2LS_GetPayConfig {

        /** C2LS_GetPayConfig platform */
        platform?: (Client2Server.EAccountPlatform|null);

        /** C2LS_GetPayConfig osType */
        osType?: (Client2Server.EOsType|null);

        /** C2LS_GetPayConfig appPlatform */
        appPlatform?: (number|null);

        /** C2LS_GetPayConfig userIp */
        userIp?: (string|null);
    }

    /** Represents a C2LS_GetPayConfig. */
    class C2LS_GetPayConfig implements IC2LS_GetPayConfig {

        /**
         * Constructs a new C2LS_GetPayConfig.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetPayConfig);

        /** C2LS_GetPayConfig platform. */
        public platform: Client2Server.EAccountPlatform;

        /** C2LS_GetPayConfig osType. */
        public osType: Client2Server.EOsType;

        /** C2LS_GetPayConfig appPlatform. */
        public appPlatform: number;

        /** C2LS_GetPayConfig userIp. */
        public userIp: string;

        /**
         * Encodes the specified C2LS_GetPayConfig message. Does not implicitly {@link Client2Server.C2LS_GetPayConfig.verify|verify} messages.
         * @param m C2LS_GetPayConfig message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetPayConfig, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetPayConfig {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30199
        }
    }

    /** Properties of a C2LS_GetPlayerBenefits. */
    interface IC2LS_GetPlayerBenefits {
    }

    /** Represents a C2LS_GetPlayerBenefits. */
    class C2LS_GetPlayerBenefits implements IC2LS_GetPlayerBenefits {

        /**
         * Constructs a new C2LS_GetPlayerBenefits.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetPlayerBenefits);

        /**
         * Encodes the specified C2LS_GetPlayerBenefits message. Does not implicitly {@link Client2Server.C2LS_GetPlayerBenefits.verify|verify} messages.
         * @param m C2LS_GetPlayerBenefits message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetPlayerBenefits, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetPlayerBenefits {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30200
        }
    }

    /** Properties of a C2LS_GetSkuList. */
    interface IC2LS_GetSkuList {

        /** C2LS_GetSkuList osType */
        osType?: (number|null);

        /** C2LS_GetSkuList appPlat */
        appPlat?: (number|null);

        /** C2LS_GetSkuList platform */
        platform?: (Client2Server.EAccountPlatform|null);
    }

    /** Represents a C2LS_GetSkuList. */
    class C2LS_GetSkuList implements IC2LS_GetSkuList {

        /**
         * Constructs a new C2LS_GetSkuList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetSkuList);

        /** C2LS_GetSkuList osType. */
        public osType: number;

        /** C2LS_GetSkuList appPlat. */
        public appPlat: number;

        /** C2LS_GetSkuList platform. */
        public platform: Client2Server.EAccountPlatform;

        /**
         * Encodes the specified C2LS_GetSkuList message. Does not implicitly {@link Client2Server.C2LS_GetSkuList.verify|verify} messages.
         * @param m C2LS_GetSkuList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetSkuList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetSkuList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30201
        }
    }

    /** Properties of a C2LS_CreatePayOrder. */
    interface IC2LS_CreatePayOrder {

        /** C2LS_CreatePayOrder platform */
        platform?: (Client2Server.EAccountPlatform|null);

        /** C2LS_CreatePayOrder osType */
        osType?: (Client2Server.EOsType|null);

        /** C2LS_CreatePayOrder skuId */
        skuId?: (number|null);

        /** C2LS_CreatePayOrder params */
        params?: (string|null);

        /** C2LS_CreatePayOrder appPlatform */
        appPlatform?: (number|null);

        /** C2LS_CreatePayOrder appVersion */
        appVersion?: (string|null);

        /** C2LS_CreatePayOrder engineVersion */
        engineVersion?: (string|null);

        /** C2LS_CreatePayOrder userIp */
        userIp?: (string|null);

        /** C2LS_CreatePayOrder token */
        token?: (string|null);
    }

    /** Represents a C2LS_CreatePayOrder. */
    class C2LS_CreatePayOrder implements IC2LS_CreatePayOrder {

        /**
         * Constructs a new C2LS_CreatePayOrder.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CreatePayOrder);

        /** C2LS_CreatePayOrder platform. */
        public platform: Client2Server.EAccountPlatform;

        /** C2LS_CreatePayOrder osType. */
        public osType: Client2Server.EOsType;

        /** C2LS_CreatePayOrder skuId. */
        public skuId: number;

        /** C2LS_CreatePayOrder params. */
        public params: string;

        /** C2LS_CreatePayOrder appPlatform. */
        public appPlatform: number;

        /** C2LS_CreatePayOrder appVersion. */
        public appVersion: string;

        /** C2LS_CreatePayOrder engineVersion. */
        public engineVersion: string;

        /** C2LS_CreatePayOrder userIp. */
        public userIp: string;

        /** C2LS_CreatePayOrder token. */
        public token: string;

        /**
         * Encodes the specified C2LS_CreatePayOrder message. Does not implicitly {@link Client2Server.C2LS_CreatePayOrder.verify|verify} messages.
         * @param m C2LS_CreatePayOrder message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CreatePayOrder, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CreatePayOrder {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30202
        }
    }

    /** Properties of a C2LS_PayDeliver. */
    interface IC2LS_PayDeliver {

        /** C2LS_PayDeliver orderId */
        orderId?: (string|null);

        /** C2LS_PayDeliver AccessToken */
        AccessToken?: (string|null);

        /** C2LS_PayDeliver SessionKey */
        SessionKey?: (string|null);

        /** C2LS_PayDeliver errCode */
        errCode?: (number|null);

        /** C2LS_PayDeliver errMsg */
        errMsg?: (string|null);

        /** C2LS_PayDeliver signature */
        signature?: (string|null);

        /** C2LS_PayDeliver purchaseData */
        purchaseData?: (string|null);

        /** C2LS_PayDeliver userIp */
        userIp?: (string|null);
    }

    /** Represents a C2LS_PayDeliver. */
    class C2LS_PayDeliver implements IC2LS_PayDeliver {

        /**
         * Constructs a new C2LS_PayDeliver.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_PayDeliver);

        /** C2LS_PayDeliver orderId. */
        public orderId: string;

        /** C2LS_PayDeliver AccessToken. */
        public AccessToken: string;

        /** C2LS_PayDeliver SessionKey. */
        public SessionKey: string;

        /** C2LS_PayDeliver errCode. */
        public errCode: number;

        /** C2LS_PayDeliver errMsg. */
        public errMsg: string;

        /** C2LS_PayDeliver signature. */
        public signature: string;

        /** C2LS_PayDeliver purchaseData. */
        public purchaseData: string;

        /** C2LS_PayDeliver userIp. */
        public userIp: string;

        /**
         * Encodes the specified C2LS_PayDeliver message. Does not implicitly {@link Client2Server.C2LS_PayDeliver.verify|verify} messages.
         * @param m C2LS_PayDeliver message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_PayDeliver, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_PayDeliver {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30203
        }
    }

    /** Properties of a C2LS_QueryPayNotDeliverOrder. */
    interface IC2LS_QueryPayNotDeliverOrder {

        /** C2LS_QueryPayNotDeliverOrder AccessToken */
        AccessToken?: (string|null);

        /** C2LS_QueryPayNotDeliverOrder SessionKey */
        SessionKey?: (string|null);

        /** C2LS_QueryPayNotDeliverOrder userIp */
        userIp?: (string|null);
    }

    /** Represents a C2LS_QueryPayNotDeliverOrder. */
    class C2LS_QueryPayNotDeliverOrder implements IC2LS_QueryPayNotDeliverOrder {

        /**
         * Constructs a new C2LS_QueryPayNotDeliverOrder.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_QueryPayNotDeliverOrder);

        /** C2LS_QueryPayNotDeliverOrder AccessToken. */
        public AccessToken: string;

        /** C2LS_QueryPayNotDeliverOrder SessionKey. */
        public SessionKey: string;

        /** C2LS_QueryPayNotDeliverOrder userIp. */
        public userIp: string;

        /**
         * Encodes the specified C2LS_QueryPayNotDeliverOrder message. Does not implicitly {@link Client2Server.C2LS_QueryPayNotDeliverOrder.verify|verify} messages.
         * @param m C2LS_QueryPayNotDeliverOrder message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_QueryPayNotDeliverOrder, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_QueryPayNotDeliverOrder {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30204
        }
    }

    /** Properties of a C2LS_PayCancel. */
    interface IC2LS_PayCancel {

        /** C2LS_PayCancel orderId */
        orderId?: (string|null);

        /** C2LS_PayCancel errCode */
        errCode?: (number|null);

        /** C2LS_PayCancel errMsg */
        errMsg?: (string|null);

        /** C2LS_PayCancel userIp */
        userIp?: (string|null);
    }

    /** Represents a C2LS_PayCancel. */
    class C2LS_PayCancel implements IC2LS_PayCancel {

        /**
         * Constructs a new C2LS_PayCancel.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_PayCancel);

        /** C2LS_PayCancel orderId. */
        public orderId: string;

        /** C2LS_PayCancel errCode. */
        public errCode: number;

        /** C2LS_PayCancel errMsg. */
        public errMsg: string;

        /** C2LS_PayCancel userIp. */
        public userIp: string;

        /**
         * Encodes the specified C2LS_PayCancel message. Does not implicitly {@link Client2Server.C2LS_PayCancel.verify|verify} messages.
         * @param m C2LS_PayCancel message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_PayCancel, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_PayCancel {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30205
        }
    }

    /** Properties of a C2PS_QRCodeInfo. */
    interface IC2PS_QRCodeInfo {
    }

    /** Represents a C2PS_QRCodeInfo. */
    class C2PS_QRCodeInfo implements IC2PS_QRCodeInfo {

        /**
         * Constructs a new C2PS_QRCodeInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_QRCodeInfo);

        /**
         * Encodes the specified C2PS_QRCodeInfo message. Does not implicitly {@link Client2Server.C2PS_QRCodeInfo.verify|verify} messages.
         * @param m C2PS_QRCodeInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_QRCodeInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_QRCodeInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30206
        }
    }

    /** Properties of a C2PS_QRCodeToken. */
    interface IC2PS_QRCodeToken {

        /** C2PS_QRCodeToken type */
        type?: (Client2Server.C2PS_QRCodeToken.Type|null);
    }

    /** Represents a C2PS_QRCodeToken. */
    class C2PS_QRCodeToken implements IC2PS_QRCodeToken {

        /**
         * Constructs a new C2PS_QRCodeToken.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_QRCodeToken);

        /** C2PS_QRCodeToken type. */
        public type: Client2Server.C2PS_QRCodeToken.Type;

        /**
         * Encodes the specified C2PS_QRCodeToken message. Does not implicitly {@link Client2Server.C2PS_QRCodeToken.verify|verify} messages.
         * @param m C2PS_QRCodeToken message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_QRCodeToken, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_QRCodeToken {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30207
        }

        /** Type enum. */
        enum Type {
            Read = 0,
            Write = 1
        }
    }

    /** Properties of a C2PS_PlanetShipLuckyWheel. */
    interface IC2PS_PlanetShipLuckyWheel {

        /** C2PS_PlanetShipLuckyWheel ratio */
        ratio?: (Client2Server.C2PS_PlanetShipLuckyWheel.Ratio|null);
    }

    /** Represents a C2PS_PlanetShipLuckyWheel. */
    class C2PS_PlanetShipLuckyWheel implements IC2PS_PlanetShipLuckyWheel {

        /**
         * Constructs a new C2PS_PlanetShipLuckyWheel.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_PlanetShipLuckyWheel);

        /** C2PS_PlanetShipLuckyWheel ratio. */
        public ratio: Client2Server.C2PS_PlanetShipLuckyWheel.Ratio;

        /**
         * Encodes the specified C2PS_PlanetShipLuckyWheel message. Does not implicitly {@link Client2Server.C2PS_PlanetShipLuckyWheel.verify|verify} messages.
         * @param m C2PS_PlanetShipLuckyWheel message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_PlanetShipLuckyWheel, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_PlanetShipLuckyWheel {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30210
        }

        /** Ratio enum. */
        enum Ratio {
            X1 = 0,
            X2 = 1,
            X3 = 2,
            X5 = 3,
            X10 = 4,
            X20 = 5
        }
    }

    /** Properties of a C2PS_PlanetShipLuckyWheelMissionData. */
    interface IC2PS_PlanetShipLuckyWheelMissionData {
    }

    /** Represents a C2PS_PlanetShipLuckyWheelMissionData. */
    class C2PS_PlanetShipLuckyWheelMissionData implements IC2PS_PlanetShipLuckyWheelMissionData {

        /**
         * Constructs a new C2PS_PlanetShipLuckyWheelMissionData.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_PlanetShipLuckyWheelMissionData);

        /**
         * Encodes the specified C2PS_PlanetShipLuckyWheelMissionData message. Does not implicitly {@link Client2Server.C2PS_PlanetShipLuckyWheelMissionData.verify|verify} messages.
         * @param m C2PS_PlanetShipLuckyWheelMissionData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_PlanetShipLuckyWheelMissionData, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_PlanetShipLuckyWheelMissionData {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30211
        }
    }

    /** Properties of a C2PS_GetPlanetShipLuckyWheelMissionReward. */
    interface IC2PS_GetPlanetShipLuckyWheelMissionReward {

        /** C2PS_GetPlanetShipLuckyWheelMissionReward missionId */
        missionId?: (number|null);
    }

    /** Represents a C2PS_GetPlanetShipLuckyWheelMissionReward. */
    class C2PS_GetPlanetShipLuckyWheelMissionReward implements IC2PS_GetPlanetShipLuckyWheelMissionReward {

        /**
         * Constructs a new C2PS_GetPlanetShipLuckyWheelMissionReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetPlanetShipLuckyWheelMissionReward);

        /** C2PS_GetPlanetShipLuckyWheelMissionReward missionId. */
        public missionId: number;

        /**
         * Encodes the specified C2PS_GetPlanetShipLuckyWheelMissionReward message. Does not implicitly {@link Client2Server.C2PS_GetPlanetShipLuckyWheelMissionReward.verify|verify} messages.
         * @param m C2PS_GetPlanetShipLuckyWheelMissionReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetPlanetShipLuckyWheelMissionReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetPlanetShipLuckyWheelMissionReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30212
        }
    }

    /** Properties of a C2PS_GetSpaceshipRoomInfo. */
    interface IC2PS_GetSpaceshipRoomInfo {
    }

    /** Represents a C2PS_GetSpaceshipRoomInfo. */
    class C2PS_GetSpaceshipRoomInfo implements IC2PS_GetSpaceshipRoomInfo {

        /**
         * Constructs a new C2PS_GetSpaceshipRoomInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetSpaceshipRoomInfo);

        /**
         * Encodes the specified C2PS_GetSpaceshipRoomInfo message. Does not implicitly {@link Client2Server.C2PS_GetSpaceshipRoomInfo.verify|verify} messages.
         * @param m C2PS_GetSpaceshipRoomInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetSpaceshipRoomInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetSpaceshipRoomInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30213
        }
    }

    /** Properties of a C2PS_GetSpaceshipTaskInfo. */
    interface IC2PS_GetSpaceshipTaskInfo {
    }

    /** Represents a C2PS_GetSpaceshipTaskInfo. */
    class C2PS_GetSpaceshipTaskInfo implements IC2PS_GetSpaceshipTaskInfo {

        /**
         * Constructs a new C2PS_GetSpaceshipTaskInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetSpaceshipTaskInfo);

        /**
         * Encodes the specified C2PS_GetSpaceshipTaskInfo message. Does not implicitly {@link Client2Server.C2PS_GetSpaceshipTaskInfo.verify|verify} messages.
         * @param m C2PS_GetSpaceshipTaskInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetSpaceshipTaskInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetSpaceshipTaskInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30214
        }
    }

    /** Properties of a C2PS_GetSpaceshipMemberContributeList. */
    interface IC2PS_GetSpaceshipMemberContributeList {
    }

    /** Represents a C2PS_GetSpaceshipMemberContributeList. */
    class C2PS_GetSpaceshipMemberContributeList implements IC2PS_GetSpaceshipMemberContributeList {

        /**
         * Constructs a new C2PS_GetSpaceshipMemberContributeList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetSpaceshipMemberContributeList);

        /**
         * Encodes the specified C2PS_GetSpaceshipMemberContributeList message. Does not implicitly {@link Client2Server.C2PS_GetSpaceshipMemberContributeList.verify|verify} messages.
         * @param m C2PS_GetSpaceshipMemberContributeList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetSpaceshipMemberContributeList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetSpaceshipMemberContributeList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30215
        }
    }

    /** Properties of a C2PS_AcceptSpaceshipTask. */
    interface IC2PS_AcceptSpaceshipTask {

        /** C2PS_AcceptSpaceshipTask taskId */
        taskId?: (number|null);
    }

    /** Represents a C2PS_AcceptSpaceshipTask. */
    class C2PS_AcceptSpaceshipTask implements IC2PS_AcceptSpaceshipTask {

        /**
         * Constructs a new C2PS_AcceptSpaceshipTask.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AcceptSpaceshipTask);

        /** C2PS_AcceptSpaceshipTask taskId. */
        public taskId: number;

        /**
         * Encodes the specified C2PS_AcceptSpaceshipTask message. Does not implicitly {@link Client2Server.C2PS_AcceptSpaceshipTask.verify|verify} messages.
         * @param m C2PS_AcceptSpaceshipTask message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AcceptSpaceshipTask, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AcceptSpaceshipTask {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30216
        }
    }

    /** Properties of a C2PS_AbandonSpaceshipTask. */
    interface IC2PS_AbandonSpaceshipTask {

        /** C2PS_AbandonSpaceshipTask taskId */
        taskId?: (number|null);
    }

    /** Represents a C2PS_AbandonSpaceshipTask. */
    class C2PS_AbandonSpaceshipTask implements IC2PS_AbandonSpaceshipTask {

        /**
         * Constructs a new C2PS_AbandonSpaceshipTask.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AbandonSpaceshipTask);

        /** C2PS_AbandonSpaceshipTask taskId. */
        public taskId: number;

        /**
         * Encodes the specified C2PS_AbandonSpaceshipTask message. Does not implicitly {@link Client2Server.C2PS_AbandonSpaceshipTask.verify|verify} messages.
         * @param m C2PS_AbandonSpaceshipTask message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AbandonSpaceshipTask, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AbandonSpaceshipTask {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30217
        }
    }

    /** Properties of a C2PS_AdminRevokeSpaceshipTask. */
    interface IC2PS_AdminRevokeSpaceshipTask {

        /** C2PS_AdminRevokeSpaceshipTask taskId */
        taskId?: (number|null);
    }

    /** Represents a C2PS_AdminRevokeSpaceshipTask. */
    class C2PS_AdminRevokeSpaceshipTask implements IC2PS_AdminRevokeSpaceshipTask {

        /**
         * Constructs a new C2PS_AdminRevokeSpaceshipTask.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_AdminRevokeSpaceshipTask);

        /** C2PS_AdminRevokeSpaceshipTask taskId. */
        public taskId: number;

        /**
         * Encodes the specified C2PS_AdminRevokeSpaceshipTask message. Does not implicitly {@link Client2Server.C2PS_AdminRevokeSpaceshipTask.verify|verify} messages.
         * @param m C2PS_AdminRevokeSpaceshipTask message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_AdminRevokeSpaceshipTask, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_AdminRevokeSpaceshipTask {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30218
        }
    }

    /** Properties of a C2PS_GetRefreshSlotInfo. */
    interface IC2PS_GetRefreshSlotInfo {

        /** C2PS_GetRefreshSlotInfo slotIndex */
        slotIndex?: (number|null);
    }

    /** Represents a C2PS_GetRefreshSlotInfo. */
    class C2PS_GetRefreshSlotInfo implements IC2PS_GetRefreshSlotInfo {

        /**
         * Constructs a new C2PS_GetRefreshSlotInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetRefreshSlotInfo);

        /** C2PS_GetRefreshSlotInfo slotIndex. */
        public slotIndex: number;

        /**
         * Encodes the specified C2PS_GetRefreshSlotInfo message. Does not implicitly {@link Client2Server.C2PS_GetRefreshSlotInfo.verify|verify} messages.
         * @param m C2PS_GetRefreshSlotInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetRefreshSlotInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetRefreshSlotInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30219
        }
    }

    /** Properties of a C2SS_GetSpaceshipRankInfo. */
    interface IC2SS_GetSpaceshipRankInfo {

        /** C2SS_GetSpaceshipRankInfo level */
        level?: (number|null);
    }

    /** Represents a C2SS_GetSpaceshipRankInfo. */
    class C2SS_GetSpaceshipRankInfo implements IC2SS_GetSpaceshipRankInfo {

        /**
         * Constructs a new C2SS_GetSpaceshipRankInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetSpaceshipRankInfo);

        /** C2SS_GetSpaceshipRankInfo level. */
        public level: number;

        /**
         * Encodes the specified C2SS_GetSpaceshipRankInfo message. Does not implicitly {@link Client2Server.C2SS_GetSpaceshipRankInfo.verify|verify} messages.
         * @param m C2SS_GetSpaceshipRankInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetSpaceshipRankInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetSpaceshipRankInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30220
        }
    }

    /** Properties of a C2PS_ClaimSpaceshipRankReward. */
    interface IC2PS_ClaimSpaceshipRankReward {
    }

    /** Represents a C2PS_ClaimSpaceshipRankReward. */
    class C2PS_ClaimSpaceshipRankReward implements IC2PS_ClaimSpaceshipRankReward {

        /**
         * Constructs a new C2PS_ClaimSpaceshipRankReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimSpaceshipRankReward);

        /**
         * Encodes the specified C2PS_ClaimSpaceshipRankReward message. Does not implicitly {@link Client2Server.C2PS_ClaimSpaceshipRankReward.verify|verify} messages.
         * @param m C2PS_ClaimSpaceshipRankReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimSpaceshipRankReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimSpaceshipRankReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30221
        }
    }

    /** Properties of a C2PS_ClaimSpaceshipScoreReward. */
    interface IC2PS_ClaimSpaceshipScoreReward {

        /** C2PS_ClaimSpaceshipScoreReward rewardId */
        rewardId?: (number|null);
    }

    /** Represents a C2PS_ClaimSpaceshipScoreReward. */
    class C2PS_ClaimSpaceshipScoreReward implements IC2PS_ClaimSpaceshipScoreReward {

        /**
         * Constructs a new C2PS_ClaimSpaceshipScoreReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimSpaceshipScoreReward);

        /** C2PS_ClaimSpaceshipScoreReward rewardId. */
        public rewardId: number;

        /**
         * Encodes the specified C2PS_ClaimSpaceshipScoreReward message. Does not implicitly {@link Client2Server.C2PS_ClaimSpaceshipScoreReward.verify|verify} messages.
         * @param m C2PS_ClaimSpaceshipScoreReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimSpaceshipScoreReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimSpaceshipScoreReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30222
        }
    }

    /** Properties of a C2PS_SpaceshipLevelSettle. */
    interface IC2PS_SpaceshipLevelSettle {
    }

    /** Represents a C2PS_SpaceshipLevelSettle. */
    class C2PS_SpaceshipLevelSettle implements IC2PS_SpaceshipLevelSettle {

        /**
         * Constructs a new C2PS_SpaceshipLevelSettle.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_SpaceshipLevelSettle);

        /**
         * Encodes the specified C2PS_SpaceshipLevelSettle message. Does not implicitly {@link Client2Server.C2PS_SpaceshipLevelSettle.verify|verify} messages.
         * @param m C2PS_SpaceshipLevelSettle message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_SpaceshipLevelSettle, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_SpaceshipLevelSettle {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30223
        }
    }

    /** Properties of a C2LS_GetClaimCoinInfo. */
    interface IC2LS_GetClaimCoinInfo {
    }

    /** Represents a C2LS_GetClaimCoinInfo. */
    class C2LS_GetClaimCoinInfo implements IC2LS_GetClaimCoinInfo {

        /**
         * Constructs a new C2LS_GetClaimCoinInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetClaimCoinInfo);

        /**
         * Encodes the specified C2LS_GetClaimCoinInfo message. Does not implicitly {@link Client2Server.C2LS_GetClaimCoinInfo.verify|verify} messages.
         * @param m C2LS_GetClaimCoinInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetClaimCoinInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetClaimCoinInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30224
        }
    }

    /** Properties of a C2LS_CollectFortuneActivityInfo. */
    interface IC2LS_CollectFortuneActivityInfo {
    }

    /** Represents a C2LS_CollectFortuneActivityInfo. */
    class C2LS_CollectFortuneActivityInfo implements IC2LS_CollectFortuneActivityInfo {

        /**
         * Constructs a new C2LS_CollectFortuneActivityInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CollectFortuneActivityInfo);

        /**
         * Encodes the specified C2LS_CollectFortuneActivityInfo message. Does not implicitly {@link Client2Server.C2LS_CollectFortuneActivityInfo.verify|verify} messages.
         * @param m C2LS_CollectFortuneActivityInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CollectFortuneActivityInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CollectFortuneActivityInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30225
        }
    }

    /** Properties of a C2LS_GetCollectFortuneActivityReward. */
    interface IC2LS_GetCollectFortuneActivityReward {

        /** C2LS_GetCollectFortuneActivityReward stage */
        stage?: (number|null);

        /** C2LS_GetCollectFortuneActivityReward totalNum */
        totalNum?: (number|null);
    }

    /** Represents a C2LS_GetCollectFortuneActivityReward. */
    class C2LS_GetCollectFortuneActivityReward implements IC2LS_GetCollectFortuneActivityReward {

        /**
         * Constructs a new C2LS_GetCollectFortuneActivityReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetCollectFortuneActivityReward);

        /** C2LS_GetCollectFortuneActivityReward stage. */
        public stage: number;

        /** C2LS_GetCollectFortuneActivityReward totalNum. */
        public totalNum: number;

        /**
         * Encodes the specified C2LS_GetCollectFortuneActivityReward message. Does not implicitly {@link Client2Server.C2LS_GetCollectFortuneActivityReward.verify|verify} messages.
         * @param m C2LS_GetCollectFortuneActivityReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetCollectFortuneActivityReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetCollectFortuneActivityReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30226
        }
    }

    /** Properties of a C2LS_CollectFortuneConfigData. */
    interface IC2LS_CollectFortuneConfigData {
    }

    /** Represents a C2LS_CollectFortuneConfigData. */
    class C2LS_CollectFortuneConfigData implements IC2LS_CollectFortuneConfigData {

        /**
         * Constructs a new C2LS_CollectFortuneConfigData.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CollectFortuneConfigData);

        /**
         * Encodes the specified C2LS_CollectFortuneConfigData message. Does not implicitly {@link Client2Server.C2LS_CollectFortuneConfigData.verify|verify} messages.
         * @param m C2LS_CollectFortuneConfigData message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CollectFortuneConfigData, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CollectFortuneConfigData {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30227
        }
    }

    /** Properties of a C2CS_WishBottleRedDot. */
    interface IC2CS_WishBottleRedDot {
    }

    /** Represents a C2CS_WishBottleRedDot. */
    class C2CS_WishBottleRedDot implements IC2CS_WishBottleRedDot {

        /**
         * Constructs a new C2CS_WishBottleRedDot.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2CS_WishBottleRedDot);

        /**
         * Encodes the specified C2CS_WishBottleRedDot message. Does not implicitly {@link Client2Server.C2CS_WishBottleRedDot.verify|verify} messages.
         * @param m C2CS_WishBottleRedDot message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2CS_WishBottleRedDot, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2CS_WishBottleRedDot {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30228
        }
    }

    /** Properties of a C2LS_CardExchangeGiftBoxInfo. */
    interface IC2LS_CardExchangeGiftBoxInfo {
    }

    /** Represents a C2LS_CardExchangeGiftBoxInfo. */
    class C2LS_CardExchangeGiftBoxInfo implements IC2LS_CardExchangeGiftBoxInfo {

        /**
         * Constructs a new C2LS_CardExchangeGiftBoxInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CardExchangeGiftBoxInfo);

        /**
         * Encodes the specified C2LS_CardExchangeGiftBoxInfo message. Does not implicitly {@link Client2Server.C2LS_CardExchangeGiftBoxInfo.verify|verify} messages.
         * @param m C2LS_CardExchangeGiftBoxInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CardExchangeGiftBoxInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CardExchangeGiftBoxInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30229
        }
    }

    /** Properties of a C2LS_CardExchangeGiftBox. */
    interface IC2LS_CardExchangeGiftBox {

        /** C2LS_CardExchangeGiftBox boxId */
        boxId?: (number|null);
    }

    /** Represents a C2LS_CardExchangeGiftBox. */
    class C2LS_CardExchangeGiftBox implements IC2LS_CardExchangeGiftBox {

        /**
         * Constructs a new C2LS_CardExchangeGiftBox.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CardExchangeGiftBox);

        /** C2LS_CardExchangeGiftBox boxId. */
        public boxId: number;

        /**
         * Encodes the specified C2LS_CardExchangeGiftBox message. Does not implicitly {@link Client2Server.C2LS_CardExchangeGiftBox.verify|verify} messages.
         * @param m C2LS_CardExchangeGiftBox message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CardExchangeGiftBox, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CardExchangeGiftBox {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30230
        }
    }

    /** Properties of a C2LS_GetCardBagCollectReward. */
    interface IC2LS_GetCardBagCollectReward {
    }

    /** Represents a C2LS_GetCardBagCollectReward. */
    class C2LS_GetCardBagCollectReward implements IC2LS_GetCardBagCollectReward {

        /**
         * Constructs a new C2LS_GetCardBagCollectReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetCardBagCollectReward);

        /**
         * Encodes the specified C2LS_GetCardBagCollectReward message. Does not implicitly {@link Client2Server.C2LS_GetCardBagCollectReward.verify|verify} messages.
         * @param m C2LS_GetCardBagCollectReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetCardBagCollectReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetCardBagCollectReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30231
        }
    }

    /** Properties of a C2LS_GachaMachineInfo. */
    interface IC2LS_GachaMachineInfo {
    }

    /** Represents a C2LS_GachaMachineInfo. */
    class C2LS_GachaMachineInfo implements IC2LS_GachaMachineInfo {

        /**
         * Constructs a new C2LS_GachaMachineInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GachaMachineInfo);

        /**
         * Encodes the specified C2LS_GachaMachineInfo message. Does not implicitly {@link Client2Server.C2LS_GachaMachineInfo.verify|verify} messages.
         * @param m C2LS_GachaMachineInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GachaMachineInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GachaMachineInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30232
        }
    }

    /** Properties of a C2LS_GachaMachine. */
    interface IC2LS_GachaMachine {

        /** C2LS_GachaMachine gachaType */
        gachaType?: (Client2Server.C2LS_GachaMachine.GachaType|null);
    }

    /** Represents a C2LS_GachaMachine. */
    class C2LS_GachaMachine implements IC2LS_GachaMachine {

        /**
         * Constructs a new C2LS_GachaMachine.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GachaMachine);

        /** C2LS_GachaMachine gachaType. */
        public gachaType: Client2Server.C2LS_GachaMachine.GachaType;

        /**
         * Encodes the specified C2LS_GachaMachine message. Does not implicitly {@link Client2Server.C2LS_GachaMachine.verify|verify} messages.
         * @param m C2LS_GachaMachine message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GachaMachine, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GachaMachine {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30233
        }

        /** GachaType enum. */
        enum GachaType {
            GachaType_Single = 0,
            GachaType_Ten = 1
        }
    }

    /** Properties of a C2LS_StatisticsAdd. */
    interface IC2LS_StatisticsAdd {

        /** C2LS_StatisticsAdd action */
        action?: (Client2Server.C2LS_StatisticsAdd.Action|null);

        /** C2LS_StatisticsAdd addCount */
        addCount?: (number|null);
    }

    /** Represents a C2LS_StatisticsAdd. */
    class C2LS_StatisticsAdd implements IC2LS_StatisticsAdd {

        /**
         * Constructs a new C2LS_StatisticsAdd.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_StatisticsAdd);

        /** C2LS_StatisticsAdd action. */
        public action: Client2Server.C2LS_StatisticsAdd.Action;

        /** C2LS_StatisticsAdd addCount. */
        public addCount: number;

        /**
         * Encodes the specified C2LS_StatisticsAdd message. Does not implicitly {@link Client2Server.C2LS_StatisticsAdd.verify|verify} messages.
         * @param m C2LS_StatisticsAdd message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_StatisticsAdd, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_StatisticsAdd {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30234
        }

        /** Action enum. */
        enum Action {
            Default = 0,
            WatchAd = 1
        }
    }

    /** Properties of a C2LS_StatisticsGet. */
    interface IC2LS_StatisticsGet {
    }

    /** Represents a C2LS_StatisticsGet. */
    class C2LS_StatisticsGet implements IC2LS_StatisticsGet {

        /**
         * Constructs a new C2LS_StatisticsGet.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_StatisticsGet);

        /**
         * Encodes the specified C2LS_StatisticsGet message. Does not implicitly {@link Client2Server.C2LS_StatisticsGet.verify|verify} messages.
         * @param m C2LS_StatisticsGet message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_StatisticsGet, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_StatisticsGet {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30235
        }
    }

    /** Properties of a C2LS_RedDotInfo. */
    interface IC2LS_RedDotInfo {
    }

    /** Represents a C2LS_RedDotInfo. */
    class C2LS_RedDotInfo implements IC2LS_RedDotInfo {

        /**
         * Constructs a new C2LS_RedDotInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_RedDotInfo);

        /**
         * Encodes the specified C2LS_RedDotInfo message. Does not implicitly {@link Client2Server.C2LS_RedDotInfo.verify|verify} messages.
         * @param m C2LS_RedDotInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_RedDotInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_RedDotInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30236
        }
    }

    /** Properties of a C2LS_ReadRedDot. */
    interface IC2LS_ReadRedDot {

        /** C2LS_ReadRedDot type */
        type?: (common_protocol.RedDotType|null);

        /** C2LS_ReadRedDot value */
        value?: (number[]|null);
    }

    /** Represents a C2LS_ReadRedDot. */
    class C2LS_ReadRedDot implements IC2LS_ReadRedDot {

        /**
         * Constructs a new C2LS_ReadRedDot.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ReadRedDot);

        /** C2LS_ReadRedDot type. */
        public type: common_protocol.RedDotType;

        /** C2LS_ReadRedDot value. */
        public value: number[];

        /**
         * Encodes the specified C2LS_ReadRedDot message. Does not implicitly {@link Client2Server.C2LS_ReadRedDot.verify|verify} messages.
         * @param m C2LS_ReadRedDot message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ReadRedDot, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ReadRedDot {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30237
        }
    }

    /** Properties of a C2LS_SetPlayerGender. */
    interface IC2LS_SetPlayerGender {

        /** C2LS_SetPlayerGender gender */
        gender?: (number|null);
    }

    /** Represents a C2LS_SetPlayerGender. */
    class C2LS_SetPlayerGender implements IC2LS_SetPlayerGender {

        /**
         * Constructs a new C2LS_SetPlayerGender.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SetPlayerGender);

        /** C2LS_SetPlayerGender gender. */
        public gender: number;

        /**
         * Encodes the specified C2LS_SetPlayerGender message. Does not implicitly {@link Client2Server.C2LS_SetPlayerGender.verify|verify} messages.
         * @param m C2LS_SetPlayerGender message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SetPlayerGender, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SetPlayerGender {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30238
        }
    }

    /** Properties of a C2LS_SetTitle. */
    interface IC2LS_SetTitle {

        /** C2LS_SetTitle titleId */
        titleId?: (number|null);
    }

    /** Represents a C2LS_SetTitle. */
    class C2LS_SetTitle implements IC2LS_SetTitle {

        /**
         * Constructs a new C2LS_SetTitle.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SetTitle);

        /** C2LS_SetTitle titleId. */
        public titleId: number;

        /**
         * Encodes the specified C2LS_SetTitle message. Does not implicitly {@link Client2Server.C2LS_SetTitle.verify|verify} messages.
         * @param m C2LS_SetTitle message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SetTitle, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SetTitle {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30239
        }
    }

    /** Properties of a C2LS_GetTitle. */
    interface IC2LS_GetTitle {
    }

    /** Represents a C2LS_GetTitle. */
    class C2LS_GetTitle implements IC2LS_GetTitle {

        /**
         * Constructs a new C2LS_GetTitle.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetTitle);

        /**
         * Encodes the specified C2LS_GetTitle message. Does not implicitly {@link Client2Server.C2LS_GetTitle.verify|verify} messages.
         * @param m C2LS_GetTitle message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetTitle, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetTitle {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30240
        }
    }

    /** Properties of a C2SS_GetDouYinSubscribeAward. */
    interface IC2SS_GetDouYinSubscribeAward {
    }

    /** Represents a C2SS_GetDouYinSubscribeAward. */
    class C2SS_GetDouYinSubscribeAward implements IC2SS_GetDouYinSubscribeAward {

        /**
         * Constructs a new C2SS_GetDouYinSubscribeAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetDouYinSubscribeAward);

        /**
         * Encodes the specified C2SS_GetDouYinSubscribeAward message. Does not implicitly {@link Client2Server.C2SS_GetDouYinSubscribeAward.verify|verify} messages.
         * @param m C2SS_GetDouYinSubscribeAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetDouYinSubscribeAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetDouYinSubscribeAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30241
        }
    }

    /** Properties of a C2LS_ExchangeShopInfo. */
    interface IC2LS_ExchangeShopInfo {
    }

    /** Represents a C2LS_ExchangeShopInfo. */
    class C2LS_ExchangeShopInfo implements IC2LS_ExchangeShopInfo {

        /**
         * Constructs a new C2LS_ExchangeShopInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ExchangeShopInfo);

        /**
         * Encodes the specified C2LS_ExchangeShopInfo message. Does not implicitly {@link Client2Server.C2LS_ExchangeShopInfo.verify|verify} messages.
         * @param m C2LS_ExchangeShopInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ExchangeShopInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ExchangeShopInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30242
        }
    }

    /** Properties of a C2LS_Exchange. */
    interface IC2LS_Exchange {

        /** C2LS_Exchange id */
        id?: (number|null);
    }

    /** Represents a C2LS_Exchange. */
    class C2LS_Exchange implements IC2LS_Exchange {

        /**
         * Constructs a new C2LS_Exchange.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_Exchange);

        /** C2LS_Exchange id. */
        public id: number;

        /**
         * Encodes the specified C2LS_Exchange message. Does not implicitly {@link Client2Server.C2LS_Exchange.verify|verify} messages.
         * @param m C2LS_Exchange message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_Exchange, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_Exchange {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30243
        }
    }

    /** Properties of a C2LS_GetDiamond. */
    interface IC2LS_GetDiamond {
    }

    /** Represents a C2LS_GetDiamond. */
    class C2LS_GetDiamond implements IC2LS_GetDiamond {

        /**
         * Constructs a new C2LS_GetDiamond.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetDiamond);

        /**
         * Encodes the specified C2LS_GetDiamond message. Does not implicitly {@link Client2Server.C2LS_GetDiamond.verify|verify} messages.
         * @param m C2LS_GetDiamond message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetDiamond, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetDiamond {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30244
        }
    }

    /** Properties of a C2LS_DiamondCostConfig. */
    interface IC2LS_DiamondCostConfig {

        /** C2LS_DiamondCostConfig osType */
        osType?: (number|null);

        /** C2LS_DiamondCostConfig appPlat */
        appPlat?: (number|null);

        /** C2LS_DiamondCostConfig platform */
        platform?: (Client2Server.EAccountPlatform|null);
    }

    /** Represents a C2LS_DiamondCostConfig. */
    class C2LS_DiamondCostConfig implements IC2LS_DiamondCostConfig {

        /**
         * Constructs a new C2LS_DiamondCostConfig.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_DiamondCostConfig);

        /** C2LS_DiamondCostConfig osType. */
        public osType: number;

        /** C2LS_DiamondCostConfig appPlat. */
        public appPlat: number;

        /** C2LS_DiamondCostConfig platform. */
        public platform: Client2Server.EAccountPlatform;

        /**
         * Encodes the specified C2LS_DiamondCostConfig message. Does not implicitly {@link Client2Server.C2LS_DiamondCostConfig.verify|verify} messages.
         * @param m C2LS_DiamondCostConfig message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_DiamondCostConfig, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_DiamondCostConfig {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30245
        }
    }

    /** Properties of a C2LS_CostDiamond. */
    interface IC2LS_CostDiamond {

        /** C2LS_CostDiamond orderId */
        orderId?: (string|null);

        /** C2LS_CostDiamond costType */
        costType?: (common_protocol.EDiamondCostType|null);

        /** C2LS_CostDiamond osType */
        osType?: (number|null);

        /** C2LS_CostDiamond appPlat */
        appPlat?: (number|null);
    }

    /** Represents a C2LS_CostDiamond. */
    class C2LS_CostDiamond implements IC2LS_CostDiamond {

        /**
         * Constructs a new C2LS_CostDiamond.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CostDiamond);

        /** C2LS_CostDiamond orderId. */
        public orderId: string;

        /** C2LS_CostDiamond costType. */
        public costType: common_protocol.EDiamondCostType;

        /** C2LS_CostDiamond osType. */
        public osType: number;

        /** C2LS_CostDiamond appPlat. */
        public appPlat: number;

        /**
         * Encodes the specified C2LS_CostDiamond message. Does not implicitly {@link Client2Server.C2LS_CostDiamond.verify|verify} messages.
         * @param m C2LS_CostDiamond message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CostDiamond, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CostDiamond {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30246
        }
    }

    /** Properties of a C2LS_BackFlowDrawMapsInfo. */
    interface IC2LS_BackFlowDrawMapsInfo {
    }

    /** Represents a C2LS_BackFlowDrawMapsInfo. */
    class C2LS_BackFlowDrawMapsInfo implements IC2LS_BackFlowDrawMapsInfo {

        /**
         * Constructs a new C2LS_BackFlowDrawMapsInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_BackFlowDrawMapsInfo);

        /**
         * Encodes the specified C2LS_BackFlowDrawMapsInfo message. Does not implicitly {@link Client2Server.C2LS_BackFlowDrawMapsInfo.verify|verify} messages.
         * @param m C2LS_BackFlowDrawMapsInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_BackFlowDrawMapsInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_BackFlowDrawMapsInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30247
        }
    }

    /** Properties of a C2LS_BackFlowDrawMap. */
    interface IC2LS_BackFlowDrawMap {
    }

    /** Represents a C2LS_BackFlowDrawMap. */
    class C2LS_BackFlowDrawMap implements IC2LS_BackFlowDrawMap {

        /**
         * Constructs a new C2LS_BackFlowDrawMap.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_BackFlowDrawMap);

        /**
         * Encodes the specified C2LS_BackFlowDrawMap message. Does not implicitly {@link Client2Server.C2LS_BackFlowDrawMap.verify|verify} messages.
         * @param m C2LS_BackFlowDrawMap message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_BackFlowDrawMap, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_BackFlowDrawMap {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30248
        }
    }

    /** Properties of a C2LS_ViewedBackFlowSkin. */
    interface IC2LS_ViewedBackFlowSkin {
    }

    /** Represents a C2LS_ViewedBackFlowSkin. */
    class C2LS_ViewedBackFlowSkin implements IC2LS_ViewedBackFlowSkin {

        /**
         * Constructs a new C2LS_ViewedBackFlowSkin.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ViewedBackFlowSkin);

        /**
         * Encodes the specified C2LS_ViewedBackFlowSkin message. Does not implicitly {@link Client2Server.C2LS_ViewedBackFlowSkin.verify|verify} messages.
         * @param m C2LS_ViewedBackFlowSkin message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ViewedBackFlowSkin, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ViewedBackFlowSkin {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30249
        }
    }

    /** Properties of a C2PS_ViewedSpaceshipDoubleWeekNotify. */
    interface IC2PS_ViewedSpaceshipDoubleWeekNotify {
    }

    /** Represents a C2PS_ViewedSpaceshipDoubleWeekNotify. */
    class C2PS_ViewedSpaceshipDoubleWeekNotify implements IC2PS_ViewedSpaceshipDoubleWeekNotify {

        /**
         * Constructs a new C2PS_ViewedSpaceshipDoubleWeekNotify.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ViewedSpaceshipDoubleWeekNotify);

        /**
         * Encodes the specified C2PS_ViewedSpaceshipDoubleWeekNotify message. Does not implicitly {@link Client2Server.C2PS_ViewedSpaceshipDoubleWeekNotify.verify|verify} messages.
         * @param m C2PS_ViewedSpaceshipDoubleWeekNotify message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ViewedSpaceshipDoubleWeekNotify, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ViewedSpaceshipDoubleWeekNotify {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30250
        }
    }

    /** Properties of a C2PS_Exchange. */
    interface IC2PS_Exchange {

        /** C2PS_Exchange id */
        id?: (number|null);
    }

    /** Represents a C2PS_Exchange. */
    class C2PS_Exchange implements IC2PS_Exchange {

        /**
         * Constructs a new C2PS_Exchange.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_Exchange);

        /** C2PS_Exchange id. */
        public id: number;

        /**
         * Encodes the specified C2PS_Exchange message. Does not implicitly {@link Client2Server.C2PS_Exchange.verify|verify} messages.
         * @param m C2PS_Exchange message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_Exchange, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_Exchange {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30251
        }
    }

    /** Properties of a C2PS_GetFreeCoin. */
    interface IC2PS_GetFreeCoin {
    }

    /** Represents a C2PS_GetFreeCoin. */
    class C2PS_GetFreeCoin implements IC2PS_GetFreeCoin {

        /**
         * Constructs a new C2PS_GetFreeCoin.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_GetFreeCoin);

        /**
         * Encodes the specified C2PS_GetFreeCoin message. Does not implicitly {@link Client2Server.C2PS_GetFreeCoin.verify|verify} messages.
         * @param m C2PS_GetFreeCoin message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_GetFreeCoin, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_GetFreeCoin {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30252
        }
    }

    /** Properties of a C2LS_CheckPassGameGift. */
    interface IC2LS_CheckPassGameGift {
    }

    /** Represents a C2LS_CheckPassGameGift. */
    class C2LS_CheckPassGameGift implements IC2LS_CheckPassGameGift {

        /**
         * Constructs a new C2LS_CheckPassGameGift.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_CheckPassGameGift);

        /**
         * Encodes the specified C2LS_CheckPassGameGift message. Does not implicitly {@link Client2Server.C2LS_CheckPassGameGift.verify|verify} messages.
         * @param m C2LS_CheckPassGameGift message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_CheckPassGameGift, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_CheckPassGameGift {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30253
        }
    }

    /** Properties of a C2LS_GetChooseGiftList. */
    interface IC2LS_GetChooseGiftList {

        /** C2LS_GetChooseGiftList itemId */
        itemId?: (number|null);
    }

    /** Represents a C2LS_GetChooseGiftList. */
    class C2LS_GetChooseGiftList implements IC2LS_GetChooseGiftList {

        /**
         * Constructs a new C2LS_GetChooseGiftList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetChooseGiftList);

        /** C2LS_GetChooseGiftList itemId. */
        public itemId: number;

        /**
         * Encodes the specified C2LS_GetChooseGiftList message. Does not implicitly {@link Client2Server.C2LS_GetChooseGiftList.verify|verify} messages.
         * @param m C2LS_GetChooseGiftList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetChooseGiftList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetChooseGiftList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30254
        }
    }

    /** Properties of a C2LS_ClaimChooseGift. */
    interface IC2LS_ClaimChooseGift {

        /** C2LS_ClaimChooseGift itemId */
        itemId?: (number|null);

        /** C2LS_ClaimChooseGift chooseGiftIds */
        chooseGiftIds?: (number[]|null);
    }

    /** Represents a C2LS_ClaimChooseGift. */
    class C2LS_ClaimChooseGift implements IC2LS_ClaimChooseGift {

        /**
         * Constructs a new C2LS_ClaimChooseGift.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ClaimChooseGift);

        /** C2LS_ClaimChooseGift itemId. */
        public itemId: number;

        /** C2LS_ClaimChooseGift chooseGiftIds. */
        public chooseGiftIds: number[];

        /**
         * Encodes the specified C2LS_ClaimChooseGift message. Does not implicitly {@link Client2Server.C2LS_ClaimChooseGift.verify|verify} messages.
         * @param m C2LS_ClaimChooseGift message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ClaimChooseGift, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ClaimChooseGift {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30255
        }
    }

    /** Properties of a C2PS_ClaimKuaiShouSidebarAward. */
    interface IC2PS_ClaimKuaiShouSidebarAward {

        /** C2PS_ClaimKuaiShouSidebarAward planetCoinNum */
        planetCoinNum?: (number|null);
    }

    /** Represents a C2PS_ClaimKuaiShouSidebarAward. */
    class C2PS_ClaimKuaiShouSidebarAward implements IC2PS_ClaimKuaiShouSidebarAward {

        /**
         * Constructs a new C2PS_ClaimKuaiShouSidebarAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2PS_ClaimKuaiShouSidebarAward);

        /** C2PS_ClaimKuaiShouSidebarAward planetCoinNum. */
        public planetCoinNum: number;

        /**
         * Encodes the specified C2PS_ClaimKuaiShouSidebarAward message. Does not implicitly {@link Client2Server.C2PS_ClaimKuaiShouSidebarAward.verify|verify} messages.
         * @param m C2PS_ClaimKuaiShouSidebarAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2PS_ClaimKuaiShouSidebarAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2PS_ClaimKuaiShouSidebarAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30256
        }
    }

    /** Properties of a C2SS_GetKuaiShouSidebarAward. */
    interface IC2SS_GetKuaiShouSidebarAward {
    }

    /** Represents a C2SS_GetKuaiShouSidebarAward. */
    class C2SS_GetKuaiShouSidebarAward implements IC2SS_GetKuaiShouSidebarAward {

        /**
         * Constructs a new C2SS_GetKuaiShouSidebarAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetKuaiShouSidebarAward);

        /**
         * Encodes the specified C2SS_GetKuaiShouSidebarAward message. Does not implicitly {@link Client2Server.C2SS_GetKuaiShouSidebarAward.verify|verify} messages.
         * @param m C2SS_GetKuaiShouSidebarAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetKuaiShouSidebarAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetKuaiShouSidebarAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30257
        }
    }

    /** Properties of a C2SS_ReportMission. */
    interface IC2SS_ReportMission {

        /** C2SS_ReportMission score */
        score?: (number|null);

        /** C2SS_ReportMission assignmentParams */
        assignmentParams?: (string|null);
    }

    /** Represents a C2SS_ReportMission. */
    class C2SS_ReportMission implements IC2SS_ReportMission {

        /**
         * Constructs a new C2SS_ReportMission.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_ReportMission);

        /** C2SS_ReportMission score. */
        public score: number;

        /** C2SS_ReportMission assignmentParams. */
        public assignmentParams: string;

        /**
         * Encodes the specified C2SS_ReportMission message. Does not implicitly {@link Client2Server.C2SS_ReportMission.verify|verify} messages.
         * @param m C2SS_ReportMission message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_ReportMission, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_ReportMission {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30258
        }
    }

    /** Properties of a C2LS_GetThemeActivityReward. */
    interface IC2LS_GetThemeActivityReward {

        /** C2LS_GetThemeActivityReward rewardId */
        rewardId?: (number|null);
    }

    /** Represents a C2LS_GetThemeActivityReward. */
    class C2LS_GetThemeActivityReward implements IC2LS_GetThemeActivityReward {

        /**
         * Constructs a new C2LS_GetThemeActivityReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetThemeActivityReward);

        /** C2LS_GetThemeActivityReward rewardId. */
        public rewardId: number;

        /**
         * Encodes the specified C2LS_GetThemeActivityReward message. Does not implicitly {@link Client2Server.C2LS_GetThemeActivityReward.verify|verify} messages.
         * @param m C2LS_GetThemeActivityReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetThemeActivityReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetThemeActivityReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30259
        }
    }

    /** Properties of a C2LS_SyncThemeActivityPlayer. */
    interface IC2LS_SyncThemeActivityPlayer {
    }

    /** Represents a C2LS_SyncThemeActivityPlayer. */
    class C2LS_SyncThemeActivityPlayer implements IC2LS_SyncThemeActivityPlayer {

        /**
         * Constructs a new C2LS_SyncThemeActivityPlayer.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SyncThemeActivityPlayer);

        /**
         * Encodes the specified C2LS_SyncThemeActivityPlayer message. Does not implicitly {@link Client2Server.C2LS_SyncThemeActivityPlayer.verify|verify} messages.
         * @param m C2LS_SyncThemeActivityPlayer message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SyncThemeActivityPlayer, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SyncThemeActivityPlayer {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30260
        }
    }

    /** Properties of a C2LS_GetBlessingInfo. */
    interface IC2LS_GetBlessingInfo {
    }

    /** Represents a C2LS_GetBlessingInfo. */
    class C2LS_GetBlessingInfo implements IC2LS_GetBlessingInfo {

        /**
         * Constructs a new C2LS_GetBlessingInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetBlessingInfo);

        /**
         * Encodes the specified C2LS_GetBlessingInfo message. Does not implicitly {@link Client2Server.C2LS_GetBlessingInfo.verify|verify} messages.
         * @param m C2LS_GetBlessingInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetBlessingInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetBlessingInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30261
        }
    }

    /** Properties of a C2LS_GetBlessingAward. */
    interface IC2LS_GetBlessingAward {
    }

    /** Represents a C2LS_GetBlessingAward. */
    class C2LS_GetBlessingAward implements IC2LS_GetBlessingAward {

        /**
         * Constructs a new C2LS_GetBlessingAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetBlessingAward);

        /**
         * Encodes the specified C2LS_GetBlessingAward message. Does not implicitly {@link Client2Server.C2LS_GetBlessingAward.verify|verify} messages.
         * @param m C2LS_GetBlessingAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetBlessingAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetBlessingAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30262
        }
    }

    /** Properties of a C2LS_GetLoginLotteryActivityInfo. */
    interface IC2LS_GetLoginLotteryActivityInfo {

        /** C2LS_GetLoginLotteryActivityInfo clearCache */
        clearCache?: (boolean|null);
    }

    /** Represents a C2LS_GetLoginLotteryActivityInfo. */
    class C2LS_GetLoginLotteryActivityInfo implements IC2LS_GetLoginLotteryActivityInfo {

        /**
         * Constructs a new C2LS_GetLoginLotteryActivityInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetLoginLotteryActivityInfo);

        /** C2LS_GetLoginLotteryActivityInfo clearCache. */
        public clearCache: boolean;

        /**
         * Encodes the specified C2LS_GetLoginLotteryActivityInfo message. Does not implicitly {@link Client2Server.C2LS_GetLoginLotteryActivityInfo.verify|verify} messages.
         * @param m C2LS_GetLoginLotteryActivityInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetLoginLotteryActivityInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetLoginLotteryActivityInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30263
        }
    }

    /** Properties of a C2LS_ThemeActivityInfo. */
    interface IC2LS_ThemeActivityInfo {
    }

    /** Represents a C2LS_ThemeActivityInfo. */
    class C2LS_ThemeActivityInfo implements IC2LS_ThemeActivityInfo {

        /**
         * Constructs a new C2LS_ThemeActivityInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ThemeActivityInfo);

        /**
         * Encodes the specified C2LS_ThemeActivityInfo message. Does not implicitly {@link Client2Server.C2LS_ThemeActivityInfo.verify|verify} messages.
         * @param m C2LS_ThemeActivityInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ThemeActivityInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ThemeActivityInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30264
        }
    }

    /** Properties of a C2LS_LoginLotteryActivityLogin. */
    interface IC2LS_LoginLotteryActivityLogin {
    }

    /** Represents a C2LS_LoginLotteryActivityLogin. */
    class C2LS_LoginLotteryActivityLogin implements IC2LS_LoginLotteryActivityLogin {

        /**
         * Constructs a new C2LS_LoginLotteryActivityLogin.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_LoginLotteryActivityLogin);

        /**
         * Encodes the specified C2LS_LoginLotteryActivityLogin message. Does not implicitly {@link Client2Server.C2LS_LoginLotteryActivityLogin.verify|verify} messages.
         * @param m C2LS_LoginLotteryActivityLogin message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_LoginLotteryActivityLogin, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_LoginLotteryActivityLogin {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30265
        }
    }

    /** Properties of a C2LS_SaveLoginLotteryActivityWinnerInfo. */
    interface IC2LS_SaveLoginLotteryActivityWinnerInfo {

        /** C2LS_SaveLoginLotteryActivityWinnerInfo name */
        name?: (string|null);

        /** C2LS_SaveLoginLotteryActivityWinnerInfo iDNo */
        iDNo?: (string|null);

        /** C2LS_SaveLoginLotteryActivityWinnerInfo phone */
        phone?: (string|null);
    }

    /** Represents a C2LS_SaveLoginLotteryActivityWinnerInfo. */
    class C2LS_SaveLoginLotteryActivityWinnerInfo implements IC2LS_SaveLoginLotteryActivityWinnerInfo {

        /**
         * Constructs a new C2LS_SaveLoginLotteryActivityWinnerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SaveLoginLotteryActivityWinnerInfo);

        /** C2LS_SaveLoginLotteryActivityWinnerInfo name. */
        public name: string;

        /** C2LS_SaveLoginLotteryActivityWinnerInfo iDNo. */
        public iDNo: string;

        /** C2LS_SaveLoginLotteryActivityWinnerInfo phone. */
        public phone: string;

        /**
         * Encodes the specified C2LS_SaveLoginLotteryActivityWinnerInfo message. Does not implicitly {@link Client2Server.C2LS_SaveLoginLotteryActivityWinnerInfo.verify|verify} messages.
         * @param m C2LS_SaveLoginLotteryActivityWinnerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SaveLoginLotteryActivityWinnerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SaveLoginLotteryActivityWinnerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30266
        }
    }

    /** Properties of a C2LS_LotteryActivityTickets. */
    interface IC2LS_LotteryActivityTickets {

        /** C2LS_LotteryActivityTickets page */
        page?: (number|null);

        /** C2LS_LotteryActivityTickets pageSize */
        pageSize?: (number|null);
    }

    /** Represents a C2LS_LotteryActivityTickets. */
    class C2LS_LotteryActivityTickets implements IC2LS_LotteryActivityTickets {

        /**
         * Constructs a new C2LS_LotteryActivityTickets.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_LotteryActivityTickets);

        /** C2LS_LotteryActivityTickets page. */
        public page: number;

        /** C2LS_LotteryActivityTickets pageSize. */
        public pageSize: number;

        /**
         * Encodes the specified C2LS_LotteryActivityTickets message. Does not implicitly {@link Client2Server.C2LS_LotteryActivityTickets.verify|verify} messages.
         * @param m C2LS_LotteryActivityTickets message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_LotteryActivityTickets, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_LotteryActivityTickets {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30267
        }
    }

    /** Properties of a C2LS_LotteryActivityWinnerInfo. */
    interface IC2LS_LotteryActivityWinnerInfo {
    }

    /** Represents a C2LS_LotteryActivityWinnerInfo. */
    class C2LS_LotteryActivityWinnerInfo implements IC2LS_LotteryActivityWinnerInfo {

        /**
         * Constructs a new C2LS_LotteryActivityWinnerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_LotteryActivityWinnerInfo);

        /**
         * Encodes the specified C2LS_LotteryActivityWinnerInfo message. Does not implicitly {@link Client2Server.C2LS_LotteryActivityWinnerInfo.verify|verify} messages.
         * @param m C2LS_LotteryActivityWinnerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_LotteryActivityWinnerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_LotteryActivityWinnerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30268
        }
    }

    /** Properties of a C2LS_UaWeekCardAd. */
    interface IC2LS_UaWeekCardAd {

        /** C2LS_UaWeekCardAd isViewedAd */
        isViewedAd?: (boolean|null);
    }

    /** Represents a C2LS_UaWeekCardAd. */
    class C2LS_UaWeekCardAd implements IC2LS_UaWeekCardAd {

        /**
         * Constructs a new C2LS_UaWeekCardAd.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UaWeekCardAd);

        /** C2LS_UaWeekCardAd isViewedAd. */
        public isViewedAd: boolean;

        /**
         * Encodes the specified C2LS_UaWeekCardAd message. Does not implicitly {@link Client2Server.C2LS_UaWeekCardAd.verify|verify} messages.
         * @param m C2LS_UaWeekCardAd message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UaWeekCardAd, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UaWeekCardAd {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30269
        }
    }

    /** Properties of a C2LS_UaWeekCardInfo. */
    interface IC2LS_UaWeekCardInfo {
    }

    /** Represents a C2LS_UaWeekCardInfo. */
    class C2LS_UaWeekCardInfo implements IC2LS_UaWeekCardInfo {

        /**
         * Constructs a new C2LS_UaWeekCardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UaWeekCardInfo);

        /**
         * Encodes the specified C2LS_UaWeekCardInfo message. Does not implicitly {@link Client2Server.C2LS_UaWeekCardInfo.verify|verify} messages.
         * @param m C2LS_UaWeekCardInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UaWeekCardInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UaWeekCardInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30270
        }
    }

    /** Properties of a C2LS_UaWeekCardView. */
    interface IC2LS_UaWeekCardView {
    }

    /** Represents a C2LS_UaWeekCardView. */
    class C2LS_UaWeekCardView implements IC2LS_UaWeekCardView {

        /**
         * Constructs a new C2LS_UaWeekCardView.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UaWeekCardView);

        /**
         * Encodes the specified C2LS_UaWeekCardView message. Does not implicitly {@link Client2Server.C2LS_UaWeekCardView.verify|verify} messages.
         * @param m C2LS_UaWeekCardView message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UaWeekCardView, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UaWeekCardView {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30271
        }
    }

    /** Properties of a C2LS_GetShearingActivityInfo. */
    interface IC2LS_GetShearingActivityInfo {
    }

    /** Represents a C2LS_GetShearingActivityInfo. */
    class C2LS_GetShearingActivityInfo implements IC2LS_GetShearingActivityInfo {

        /**
         * Constructs a new C2LS_GetShearingActivityInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetShearingActivityInfo);

        /**
         * Encodes the specified C2LS_GetShearingActivityInfo message. Does not implicitly {@link Client2Server.C2LS_GetShearingActivityInfo.verify|verify} messages.
         * @param m C2LS_GetShearingActivityInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetShearingActivityInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetShearingActivityInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30272
        }
    }

    /** Properties of a C2LS_Shearing. */
    interface IC2LS_Shearing {

        /** C2LS_Shearing index */
        index?: (number|null);

        /** C2LS_Shearing blockId */
        blockId?: (number|null);
    }

    /** Represents a C2LS_Shearing. */
    class C2LS_Shearing implements IC2LS_Shearing {

        /**
         * Constructs a new C2LS_Shearing.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_Shearing);

        /** C2LS_Shearing index. */
        public index: number;

        /** C2LS_Shearing blockId. */
        public blockId: number;

        /**
         * Encodes the specified C2LS_Shearing message. Does not implicitly {@link Client2Server.C2LS_Shearing.verify|verify} messages.
         * @param m C2LS_Shearing message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_Shearing, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_Shearing {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30273
        }
    }

    /** Properties of a C2SS_QQInviteReward. */
    interface IC2SS_QQInviteReward {

        /** C2SS_QQInviteReward index */
        index?: (number|null);
    }

    /** Represents a C2SS_QQInviteReward. */
    class C2SS_QQInviteReward implements IC2SS_QQInviteReward {

        /**
         * Constructs a new C2SS_QQInviteReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_QQInviteReward);

        /** C2SS_QQInviteReward index. */
        public index: number;

        /**
         * Encodes the specified C2SS_QQInviteReward message. Does not implicitly {@link Client2Server.C2SS_QQInviteReward.verify|verify} messages.
         * @param m C2SS_QQInviteReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_QQInviteReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_QQInviteReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30274
        }
    }

    /** Properties of a C2CS_SyncWorldChat. */
    interface IC2CS_SyncWorldChat {
    }

    /** Represents a C2CS_SyncWorldChat. */
    class C2CS_SyncWorldChat implements IC2CS_SyncWorldChat {

        /**
         * Constructs a new C2CS_SyncWorldChat.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2CS_SyncWorldChat);

        /**
         * Encodes the specified C2CS_SyncWorldChat message. Does not implicitly {@link Client2Server.C2CS_SyncWorldChat.verify|verify} messages.
         * @param m C2CS_SyncWorldChat message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2CS_SyncWorldChat, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2CS_SyncWorldChat {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30278
        }
    }

    /** Properties of a C2LS_UnlockBlockList. */
    interface IC2LS_UnlockBlockList {
    }

    /** Represents a C2LS_UnlockBlockList. */
    class C2LS_UnlockBlockList implements IC2LS_UnlockBlockList {

        /**
         * Constructs a new C2LS_UnlockBlockList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_UnlockBlockList);

        /**
         * Encodes the specified C2LS_UnlockBlockList message. Does not implicitly {@link Client2Server.C2LS_UnlockBlockList.verify|verify} messages.
         * @param m C2LS_UnlockBlockList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_UnlockBlockList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_UnlockBlockList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30279
        }
    }

    /** Properties of a C2LS_GetBellRewardInfo. */
    interface IC2LS_GetBellRewardInfo {
    }

    /** Represents a C2LS_GetBellRewardInfo. */
    class C2LS_GetBellRewardInfo implements IC2LS_GetBellRewardInfo {

        /**
         * Constructs a new C2LS_GetBellRewardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetBellRewardInfo);

        /**
         * Encodes the specified C2LS_GetBellRewardInfo message. Does not implicitly {@link Client2Server.C2LS_GetBellRewardInfo.verify|verify} messages.
         * @param m C2LS_GetBellRewardInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetBellRewardInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetBellRewardInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30280
        }
    }

    /** Properties of a C2LS_GetBellReward. */
    interface IC2LS_GetBellReward {

        /** C2LS_GetBellReward bellId */
        bellId?: (number|null);
    }

    /** Represents a C2LS_GetBellReward. */
    class C2LS_GetBellReward implements IC2LS_GetBellReward {

        /**
         * Constructs a new C2LS_GetBellReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetBellReward);

        /** C2LS_GetBellReward bellId. */
        public bellId: number;

        /**
         * Encodes the specified C2LS_GetBellReward message. Does not implicitly {@link Client2Server.C2LS_GetBellReward.verify|verify} messages.
         * @param m C2LS_GetBellReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetBellReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetBellReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30281
        }
    }

    /** Properties of a C2LS_GetPostcardInfo. */
    interface IC2LS_GetPostcardInfo {
    }

    /** Represents a C2LS_GetPostcardInfo. */
    class C2LS_GetPostcardInfo implements IC2LS_GetPostcardInfo {

        /**
         * Constructs a new C2LS_GetPostcardInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetPostcardInfo);

        /**
         * Encodes the specified C2LS_GetPostcardInfo message. Does not implicitly {@link Client2Server.C2LS_GetPostcardInfo.verify|verify} messages.
         * @param m C2LS_GetPostcardInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetPostcardInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetPostcardInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30282
        }
    }

    /** Properties of a C2LS_SendPostcard. */
    interface IC2LS_SendPostcard {

        /** C2LS_SendPostcard fid */
        fid?: (string|null);

        /** C2LS_SendPostcard postcardId */
        postcardId?: (number|null);
    }

    /** Represents a C2LS_SendPostcard. */
    class C2LS_SendPostcard implements IC2LS_SendPostcard {

        /**
         * Constructs a new C2LS_SendPostcard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_SendPostcard);

        /** C2LS_SendPostcard fid. */
        public fid: string;

        /** C2LS_SendPostcard postcardId. */
        public postcardId: number;

        /**
         * Encodes the specified C2LS_SendPostcard message. Does not implicitly {@link Client2Server.C2LS_SendPostcard.verify|verify} messages.
         * @param m C2LS_SendPostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_SendPostcard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_SendPostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30283
        }
    }

    /** Properties of a C2LS_GetPostcardGiftList. */
    interface IC2LS_GetPostcardGiftList {
    }

    /** Represents a C2LS_GetPostcardGiftList. */
    class C2LS_GetPostcardGiftList implements IC2LS_GetPostcardGiftList {

        /**
         * Constructs a new C2LS_GetPostcardGiftList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_GetPostcardGiftList);

        /**
         * Encodes the specified C2LS_GetPostcardGiftList message. Does not implicitly {@link Client2Server.C2LS_GetPostcardGiftList.verify|verify} messages.
         * @param m C2LS_GetPostcardGiftList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_GetPostcardGiftList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_GetPostcardGiftList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30284
        }
    }

    /** Properties of a C2LS_ReceivePostcard. */
    interface IC2LS_ReceivePostcard {

        /** C2LS_ReceivePostcard giftId */
        giftId?: (string|null);
    }

    /** Represents a C2LS_ReceivePostcard. */
    class C2LS_ReceivePostcard implements IC2LS_ReceivePostcard {

        /**
         * Constructs a new C2LS_ReceivePostcard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ReceivePostcard);

        /** C2LS_ReceivePostcard giftId. */
        public giftId: string;

        /**
         * Encodes the specified C2LS_ReceivePostcard message. Does not implicitly {@link Client2Server.C2LS_ReceivePostcard.verify|verify} messages.
         * @param m C2LS_ReceivePostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ReceivePostcard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ReceivePostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30285
        }
    }

    /** Properties of a C2LS_ExchangeRewardByPostcardBagId. */
    interface IC2LS_ExchangeRewardByPostcardBagId {

        /** C2LS_ExchangeRewardByPostcardBagId bagId */
        bagId?: (number|null);
    }

    /** Represents a C2LS_ExchangeRewardByPostcardBagId. */
    class C2LS_ExchangeRewardByPostcardBagId implements IC2LS_ExchangeRewardByPostcardBagId {

        /**
         * Constructs a new C2LS_ExchangeRewardByPostcardBagId.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ExchangeRewardByPostcardBagId);

        /** C2LS_ExchangeRewardByPostcardBagId bagId. */
        public bagId: number;

        /**
         * Encodes the specified C2LS_ExchangeRewardByPostcardBagId message. Does not implicitly {@link Client2Server.C2LS_ExchangeRewardByPostcardBagId.verify|verify} messages.
         * @param m C2LS_ExchangeRewardByPostcardBagId message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ExchangeRewardByPostcardBagId, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ExchangeRewardByPostcardBagId {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30286
        }
    }

    /** Properties of a C2LS_ShareRequestForPostcard. */
    interface IC2LS_ShareRequestForPostcard {

        /** C2LS_ShareRequestForPostcard postcardId */
        postcardId?: (number|null);
    }

    /** Represents a C2LS_ShareRequestForPostcard. */
    class C2LS_ShareRequestForPostcard implements IC2LS_ShareRequestForPostcard {

        /**
         * Constructs a new C2LS_ShareRequestForPostcard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ShareRequestForPostcard);

        /** C2LS_ShareRequestForPostcard postcardId. */
        public postcardId: number;

        /**
         * Encodes the specified C2LS_ShareRequestForPostcard message. Does not implicitly {@link Client2Server.C2LS_ShareRequestForPostcard.verify|verify} messages.
         * @param m C2LS_ShareRequestForPostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ShareRequestForPostcard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ShareRequestForPostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30287
        }
    }

    /** Properties of a C2LS_ShareToSendPostcard. */
    interface IC2LS_ShareToSendPostcard {

        /** C2LS_ShareToSendPostcard shareLinkUuid */
        shareLinkUuid?: (string|null);
    }

    /** Represents a C2LS_ShareToSendPostcard. */
    class C2LS_ShareToSendPostcard implements IC2LS_ShareToSendPostcard {

        /**
         * Constructs a new C2LS_ShareToSendPostcard.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_ShareToSendPostcard);

        /** C2LS_ShareToSendPostcard shareLinkUuid. */
        public shareLinkUuid: string;

        /**
         * Encodes the specified C2LS_ShareToSendPostcard message. Does not implicitly {@link Client2Server.C2LS_ShareToSendPostcard.verify|verify} messages.
         * @param m C2LS_ShareToSendPostcard message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_ShareToSendPostcard, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_ShareToSendPostcard {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30288
        }
    }

    /** Properties of a C2LS_PostcardExchangeGiftBoxInfo. */
    interface IC2LS_PostcardExchangeGiftBoxInfo {
    }

    /** Represents a C2LS_PostcardExchangeGiftBoxInfo. */
    class C2LS_PostcardExchangeGiftBoxInfo implements IC2LS_PostcardExchangeGiftBoxInfo {

        /**
         * Constructs a new C2LS_PostcardExchangeGiftBoxInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_PostcardExchangeGiftBoxInfo);

        /**
         * Encodes the specified C2LS_PostcardExchangeGiftBoxInfo message. Does not implicitly {@link Client2Server.C2LS_PostcardExchangeGiftBoxInfo.verify|verify} messages.
         * @param m C2LS_PostcardExchangeGiftBoxInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_PostcardExchangeGiftBoxInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_PostcardExchangeGiftBoxInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30289
        }
    }

    /** Properties of a C2LS_PostcardExchangeGiftBox. */
    interface IC2LS_PostcardExchangeGiftBox {

        /** C2LS_PostcardExchangeGiftBox boxId */
        boxId?: (number|null);
    }

    /** Represents a C2LS_PostcardExchangeGiftBox. */
    class C2LS_PostcardExchangeGiftBox implements IC2LS_PostcardExchangeGiftBox {

        /**
         * Constructs a new C2LS_PostcardExchangeGiftBox.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2LS_PostcardExchangeGiftBox);

        /** C2LS_PostcardExchangeGiftBox boxId. */
        public boxId: number;

        /**
         * Encodes the specified C2LS_PostcardExchangeGiftBox message. Does not implicitly {@link Client2Server.C2LS_PostcardExchangeGiftBox.verify|verify} messages.
         * @param m C2LS_PostcardExchangeGiftBox message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2LS_PostcardExchangeGiftBox, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2LS_PostcardExchangeGiftBox {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30290
        }
    }

    /** Properties of a C2SS_GetBellRankInfo. */
    interface IC2SS_GetBellRankInfo {

        /** C2SS_GetBellRankInfo type */
        type?: (number|null);

        /** C2SS_GetBellRankInfo page */
        page?: (number|null);

        /** C2SS_GetBellRankInfo pageSize */
        pageSize?: (number|null);

        /** C2SS_GetBellRankInfo rankCode */
        rankCode?: (number|null);
    }

    /** Represents a C2SS_GetBellRankInfo. */
    class C2SS_GetBellRankInfo implements IC2SS_GetBellRankInfo {

        /**
         * Constructs a new C2SS_GetBellRankInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2SS_GetBellRankInfo);

        /** C2SS_GetBellRankInfo type. */
        public type: number;

        /** C2SS_GetBellRankInfo page. */
        public page: number;

        /** C2SS_GetBellRankInfo pageSize. */
        public pageSize: number;

        /** C2SS_GetBellRankInfo rankCode. */
        public rankCode: number;

        /**
         * Encodes the specified C2SS_GetBellRankInfo message. Does not implicitly {@link Client2Server.C2SS_GetBellRankInfo.verify|verify} messages.
         * @param m C2SS_GetBellRankInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2SS_GetBellRankInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2SS_GetBellRankInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 30291
        }
    }

    /** Properties of a C2RS_PlayerInfo. */
    interface IC2RS_PlayerInfo {
    }

    /** Represents a C2RS_PlayerInfo. */
    class C2RS_PlayerInfo implements IC2RS_PlayerInfo {

        /**
         * Constructs a new C2RS_PlayerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_PlayerInfo);

        /**
         * Encodes the specified C2RS_PlayerInfo message. Does not implicitly {@link Client2Server.C2RS_PlayerInfo.verify|verify} messages.
         * @param m C2RS_PlayerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_PlayerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_PlayerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31001
        }
    }

    /** Properties of a C2RS_FinishCarry. */
    interface IC2RS_FinishCarry {

        /** C2RS_FinishCarry atWhoseGround */
        atWhoseGround?: (string|null);

        /** C2RS_FinishCarry atWhichTrack */
        atWhichTrack?: (string|null);
    }

    /** Represents a C2RS_FinishCarry. */
    class C2RS_FinishCarry implements IC2RS_FinishCarry {

        /**
         * Constructs a new C2RS_FinishCarry.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_FinishCarry);

        /** C2RS_FinishCarry atWhoseGround. */
        public atWhoseGround: string;

        /** C2RS_FinishCarry atWhichTrack. */
        public atWhichTrack: string;

        /**
         * Encodes the specified C2RS_FinishCarry message. Does not implicitly {@link Client2Server.C2RS_FinishCarry.verify|verify} messages.
         * @param m C2RS_FinishCarry message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_FinishCarry, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_FinishCarry {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31002
        }
    }

    /** Properties of a C2RS_RefreshBeach. */
    interface IC2RS_RefreshBeach {
    }

    /** Represents a C2RS_RefreshBeach. */
    class C2RS_RefreshBeach implements IC2RS_RefreshBeach {

        /**
         * Constructs a new C2RS_RefreshBeach.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_RefreshBeach);

        /**
         * Encodes the specified C2RS_RefreshBeach message. Does not implicitly {@link Client2Server.C2RS_RefreshBeach.verify|verify} messages.
         * @param m C2RS_RefreshBeach message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_RefreshBeach, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_RefreshBeach {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31003
        }
    }

    /** Properties of a C2RS_VisitList. */
    interface IC2RS_VisitList {
    }

    /** Represents a C2RS_VisitList. */
    class C2RS_VisitList implements IC2RS_VisitList {

        /**
         * Constructs a new C2RS_VisitList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_VisitList);

        /**
         * Encodes the specified C2RS_VisitList message. Does not implicitly {@link Client2Server.C2RS_VisitList.verify|verify} messages.
         * @param m C2RS_VisitList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_VisitList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_VisitList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31004
        }
    }

    /** Properties of a C2RS_Visit. */
    interface IC2RS_Visit {

        /** C2RS_Visit from */
        from?: (string|null);

        /** C2RS_Visit to */
        to?: (string|null);

        /** C2RS_Visit roomId */
        roomId?: (string|null);

        /** C2RS_Visit source */
        source?: (Client2Server.C2RS_Visit.Source|null);
    }

    /** Represents a C2RS_Visit. */
    class C2RS_Visit implements IC2RS_Visit {

        /**
         * Constructs a new C2RS_Visit.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_Visit);

        /** C2RS_Visit from. */
        public from: string;

        /** C2RS_Visit to. */
        public to: string;

        /** C2RS_Visit roomId. */
        public roomId: string;

        /** C2RS_Visit source. */
        public source: Client2Server.C2RS_Visit.Source;

        /**
         * Encodes the specified C2RS_Visit message. Does not implicitly {@link Client2Server.C2RS_Visit.verify|verify} messages.
         * @param m C2RS_Visit message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_Visit, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_Visit {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31005
        }

        /** Source enum. */
        enum Source {
            Invalid = 0,
            Nearby = 1,
            Enemy = 2,
            Cheer = 3,
            Transport = 4,
            GoHome = 5
        }
    }

    /** Properties of a C2RS_ReceiveAward. */
    interface IC2RS_ReceiveAward {
    }

    /** Represents a C2RS_ReceiveAward. */
    class C2RS_ReceiveAward implements IC2RS_ReceiveAward {

        /**
         * Constructs a new C2RS_ReceiveAward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_ReceiveAward);

        /**
         * Encodes the specified C2RS_ReceiveAward message. Does not implicitly {@link Client2Server.C2RS_ReceiveAward.verify|verify} messages.
         * @param m C2RS_ReceiveAward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_ReceiveAward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_ReceiveAward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31006
        }
    }

    /** Properties of a C2RS_TransportInfo. */
    interface IC2RS_TransportInfo {
    }

    /** Represents a C2RS_TransportInfo. */
    class C2RS_TransportInfo implements IC2RS_TransportInfo {

        /**
         * Constructs a new C2RS_TransportInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_TransportInfo);

        /**
         * Encodes the specified C2RS_TransportInfo message. Does not implicitly {@link Client2Server.C2RS_TransportInfo.verify|verify} messages.
         * @param m C2RS_TransportInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_TransportInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_TransportInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31007
        }
    }

    /** Properties of a C2RS_EnemyList. */
    interface IC2RS_EnemyList {

        /** C2RS_EnemyList page */
        page?: (number|null);
    }

    /** Represents a C2RS_EnemyList. */
    class C2RS_EnemyList implements IC2RS_EnemyList {

        /**
         * Constructs a new C2RS_EnemyList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_EnemyList);

        /** C2RS_EnemyList page. */
        public page: number;

        /**
         * Encodes the specified C2RS_EnemyList message. Does not implicitly {@link Client2Server.C2RS_EnemyList.verify|verify} messages.
         * @param m C2RS_EnemyList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_EnemyList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_EnemyList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31008
        }
    }

    /** Properties of a C2RS_LogList. */
    interface IC2RS_LogList {

        /** C2RS_LogList page */
        page?: (number|null);
    }

    /** Represents a C2RS_LogList. */
    class C2RS_LogList implements IC2RS_LogList {

        /**
         * Constructs a new C2RS_LogList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_LogList);

        /** C2RS_LogList page. */
        public page: number;

        /**
         * Encodes the specified C2RS_LogList message. Does not implicitly {@link Client2Server.C2RS_LogList.verify|verify} messages.
         * @param m C2RS_LogList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_LogList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_LogList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31009
        }
    }

    /** Properties of a C2RS_Cheer. */
    interface IC2RS_Cheer {

        /** C2RS_Cheer roomId */
        roomId?: (string|null);

        /** C2RS_Cheer forWhom */
        forWhom?: (string|null);

        /** C2RS_Cheer whoseGround */
        whoseGround?: (string|null);

        /** C2RS_Cheer whichTrack */
        whichTrack?: (number|null);

        /** C2RS_Cheer trackSerialId */
        trackSerialId?: (string|null);
    }

    /** Represents a C2RS_Cheer. */
    class C2RS_Cheer implements IC2RS_Cheer {

        /**
         * Constructs a new C2RS_Cheer.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_Cheer);

        /** C2RS_Cheer roomId. */
        public roomId: string;

        /** C2RS_Cheer forWhom. */
        public forWhom: string;

        /** C2RS_Cheer whoseGround. */
        public whoseGround: string;

        /** C2RS_Cheer whichTrack. */
        public whichTrack: number;

        /** C2RS_Cheer trackSerialId. */
        public trackSerialId: string;

        /**
         * Encodes the specified C2RS_Cheer message. Does not implicitly {@link Client2Server.C2RS_Cheer.verify|verify} messages.
         * @param m C2RS_Cheer message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_Cheer, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_Cheer {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31010
        }
    }

    /** Properties of a C2RS_ChangeCamp. */
    interface IC2RS_ChangeCamp {

        /** C2RS_ChangeCamp teamId */
        teamId?: (number|null);

        /** C2RS_ChangeCamp atWhoseGround */
        atWhoseGround?: (string|null);

        /** C2RS_ChangeCamp atWhichTrack */
        atWhichTrack?: (number|null);

        /** C2RS_ChangeCamp serialIds */
        serialIds?: (string[]|null);
    }

    /** Represents a C2RS_ChangeCamp. */
    class C2RS_ChangeCamp implements IC2RS_ChangeCamp {

        /**
         * Constructs a new C2RS_ChangeCamp.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_ChangeCamp);

        /** C2RS_ChangeCamp teamId. */
        public teamId: number;

        /** C2RS_ChangeCamp atWhoseGround. */
        public atWhoseGround: string;

        /** C2RS_ChangeCamp atWhichTrack. */
        public atWhichTrack: number;

        /** C2RS_ChangeCamp serialIds. */
        public serialIds: string[];

        /**
         * Encodes the specified C2RS_ChangeCamp message. Does not implicitly {@link Client2Server.C2RS_ChangeCamp.verify|verify} messages.
         * @param m C2RS_ChangeCamp message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_ChangeCamp, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_ChangeCamp {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31011
        }
    }

    /** Properties of a C2RS_UseMushroom. */
    interface IC2RS_UseMushroom {

        /** C2RS_UseMushroom forWhom */
        forWhom?: (string|null);

        /** C2RS_UseMushroom whoseGround */
        whoseGround?: (string|null);

        /** C2RS_UseMushroom cnt */
        cnt?: (number|null);
    }

    /** Represents a C2RS_UseMushroom. */
    class C2RS_UseMushroom implements IC2RS_UseMushroom {

        /**
         * Constructs a new C2RS_UseMushroom.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_UseMushroom);

        /** C2RS_UseMushroom forWhom. */
        public forWhom: string;

        /** C2RS_UseMushroom whoseGround. */
        public whoseGround: string;

        /** C2RS_UseMushroom cnt. */
        public cnt: number;

        /**
         * Encodes the specified C2RS_UseMushroom message. Does not implicitly {@link Client2Server.C2RS_UseMushroom.verify|verify} messages.
         * @param m C2RS_UseMushroom message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_UseMushroom, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_UseMushroom {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31012
        }
    }

    /** Properties of a C2RS_GuideFinish. */
    interface IC2RS_GuideFinish {
    }

    /** Represents a C2RS_GuideFinish. */
    class C2RS_GuideFinish implements IC2RS_GuideFinish {

        /**
         * Constructs a new C2RS_GuideFinish.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GuideFinish);

        /**
         * Encodes the specified C2RS_GuideFinish message. Does not implicitly {@link Client2Server.C2RS_GuideFinish.verify|verify} messages.
         * @param m C2RS_GuideFinish message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GuideFinish, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GuideFinish {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31013
        }
    }

    /** Properties of a C2RS_GetMyCheerInfo. */
    interface IC2RS_GetMyCheerInfo {
    }

    /** Represents a C2RS_GetMyCheerInfo. */
    class C2RS_GetMyCheerInfo implements IC2RS_GetMyCheerInfo {

        /**
         * Constructs a new C2RS_GetMyCheerInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetMyCheerInfo);

        /**
         * Encodes the specified C2RS_GetMyCheerInfo message. Does not implicitly {@link Client2Server.C2RS_GetMyCheerInfo.verify|verify} messages.
         * @param m C2RS_GetMyCheerInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetMyCheerInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetMyCheerInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31014
        }
    }

    /** Properties of a C2RS_RewardOrderPass. */
    interface IC2RS_RewardOrderPass {

        /** C2RS_RewardOrderPass ids */
        ids?: (string[]|null);
    }

    /** Represents a C2RS_RewardOrderPass. */
    class C2RS_RewardOrderPass implements IC2RS_RewardOrderPass {

        /**
         * Constructs a new C2RS_RewardOrderPass.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_RewardOrderPass);

        /** C2RS_RewardOrderPass ids. */
        public ids: string[];

        /**
         * Encodes the specified C2RS_RewardOrderPass message. Does not implicitly {@link Client2Server.C2RS_RewardOrderPass.verify|verify} messages.
         * @param m C2RS_RewardOrderPass message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_RewardOrderPass, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_RewardOrderPass {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31015
        }
    }

    /** Properties of a C2RS_GetRallyConfig. */
    interface IC2RS_GetRallyConfig {
    }

    /** Represents a C2RS_GetRallyConfig. */
    class C2RS_GetRallyConfig implements IC2RS_GetRallyConfig {

        /**
         * Constructs a new C2RS_GetRallyConfig.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetRallyConfig);

        /**
         * Encodes the specified C2RS_GetRallyConfig message. Does not implicitly {@link Client2Server.C2RS_GetRallyConfig.verify|verify} messages.
         * @param m C2RS_GetRallyConfig message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetRallyConfig, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetRallyConfig {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31016
        }
    }

    /** Properties of a C2RS_RallyFinishTriggerGuide. */
    interface IC2RS_RallyFinishTriggerGuide {

        /** C2RS_RallyFinishTriggerGuide guide */
        guide?: (number|null);
    }

    /** Represents a C2RS_RallyFinishTriggerGuide. */
    class C2RS_RallyFinishTriggerGuide implements IC2RS_RallyFinishTriggerGuide {

        /**
         * Constructs a new C2RS_RallyFinishTriggerGuide.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_RallyFinishTriggerGuide);

        /** C2RS_RallyFinishTriggerGuide guide. */
        public guide: number;

        /**
         * Encodes the specified C2RS_RallyFinishTriggerGuide message. Does not implicitly {@link Client2Server.C2RS_RallyFinishTriggerGuide.verify|verify} messages.
         * @param m C2RS_RallyFinishTriggerGuide message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_RallyFinishTriggerGuide, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_RallyFinishTriggerGuide {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31017
        }
    }

    /** Properties of a C2RS_GetFarmRoomInfo. */
    interface IC2RS_GetFarmRoomInfo {
    }

    /** Represents a C2RS_GetFarmRoomInfo. */
    class C2RS_GetFarmRoomInfo implements IC2RS_GetFarmRoomInfo {

        /**
         * Constructs a new C2RS_GetFarmRoomInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetFarmRoomInfo);

        /**
         * Encodes the specified C2RS_GetFarmRoomInfo message. Does not implicitly {@link Client2Server.C2RS_GetFarmRoomInfo.verify|verify} messages.
         * @param m C2RS_GetFarmRoomInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetFarmRoomInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetFarmRoomInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31018
        }
    }

    /** Properties of a C2RS_GetFarmMemberContributeList. */
    interface IC2RS_GetFarmMemberContributeList {
    }

    /** Represents a C2RS_GetFarmMemberContributeList. */
    class C2RS_GetFarmMemberContributeList implements IC2RS_GetFarmMemberContributeList {

        /**
         * Constructs a new C2RS_GetFarmMemberContributeList.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetFarmMemberContributeList);

        /**
         * Encodes the specified C2RS_GetFarmMemberContributeList message. Does not implicitly {@link Client2Server.C2RS_GetFarmMemberContributeList.verify|verify} messages.
         * @param m C2RS_GetFarmMemberContributeList message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetFarmMemberContributeList, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetFarmMemberContributeList {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31019
        }
    }

    /** Properties of a C2RS_GetFarmRankInfo. */
    interface IC2RS_GetFarmRankInfo {

        /** C2RS_GetFarmRankInfo level */
        level?: (number|null);
    }

    /** Represents a C2RS_GetFarmRankInfo. */
    class C2RS_GetFarmRankInfo implements IC2RS_GetFarmRankInfo {

        /**
         * Constructs a new C2RS_GetFarmRankInfo.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetFarmRankInfo);

        /** C2RS_GetFarmRankInfo level. */
        public level: number;

        /**
         * Encodes the specified C2RS_GetFarmRankInfo message. Does not implicitly {@link Client2Server.C2RS_GetFarmRankInfo.verify|verify} messages.
         * @param m C2RS_GetFarmRankInfo message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetFarmRankInfo, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetFarmRankInfo {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31020
        }
    }

    /** Properties of a C2RS_FarmScoreRewards. */
    interface IC2RS_FarmScoreRewards {
    }

    /** Represents a C2RS_FarmScoreRewards. */
    class C2RS_FarmScoreRewards implements IC2RS_FarmScoreRewards {

        /**
         * Constructs a new C2RS_FarmScoreRewards.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_FarmScoreRewards);

        /**
         * Encodes the specified C2RS_FarmScoreRewards message. Does not implicitly {@link Client2Server.C2RS_FarmScoreRewards.verify|verify} messages.
         * @param m C2RS_FarmScoreRewards message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_FarmScoreRewards, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_FarmScoreRewards {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31021
        }
    }

    /** Properties of a C2RS_ClaimFarmScoreReward. */
    interface IC2RS_ClaimFarmScoreReward {

        /** C2RS_ClaimFarmScoreReward rewardId */
        rewardId?: (number|null);
    }

    /** Represents a C2RS_ClaimFarmScoreReward. */
    class C2RS_ClaimFarmScoreReward implements IC2RS_ClaimFarmScoreReward {

        /**
         * Constructs a new C2RS_ClaimFarmScoreReward.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_ClaimFarmScoreReward);

        /** C2RS_ClaimFarmScoreReward rewardId. */
        public rewardId: number;

        /**
         * Encodes the specified C2RS_ClaimFarmScoreReward message. Does not implicitly {@link Client2Server.C2RS_ClaimFarmScoreReward.verify|verify} messages.
         * @param m C2RS_ClaimFarmScoreReward message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_ClaimFarmScoreReward, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_ClaimFarmScoreReward {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31022
        }
    }

    /** Properties of a C2RS_GetMushroomCount. */
    interface IC2RS_GetMushroomCount {
    }

    /** Represents a C2RS_GetMushroomCount. */
    class C2RS_GetMushroomCount implements IC2RS_GetMushroomCount {

        /**
         * Constructs a new C2RS_GetMushroomCount.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetMushroomCount);

        /**
         * Encodes the specified C2RS_GetMushroomCount message. Does not implicitly {@link Client2Server.C2RS_GetMushroomCount.verify|verify} messages.
         * @param m C2RS_GetMushroomCount message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetMushroomCount, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetMushroomCount {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31023
        }
    }

    /** Properties of a C2RS_GetCampMushroomRank. */
    interface IC2RS_GetCampMushroomRank {

        /** C2RS_GetCampMushroomRank groundFid */
        groundFid?: (string|null);

        /** C2RS_GetCampMushroomRank fid */
        fid?: (string|null);

        /** C2RS_GetCampMushroomRank trackIndex */
        trackIndex?: (number|null);
    }

    /** Represents a C2RS_GetCampMushroomRank. */
    class C2RS_GetCampMushroomRank implements IC2RS_GetCampMushroomRank {

        /**
         * Constructs a new C2RS_GetCampMushroomRank.
         * @param [p] Properties to set
         */
        constructor(p?: Client2Server.IC2RS_GetCampMushroomRank);

        /** C2RS_GetCampMushroomRank groundFid. */
        public groundFid: string;

        /** C2RS_GetCampMushroomRank fid. */
        public fid: string;

        /** C2RS_GetCampMushroomRank trackIndex. */
        public trackIndex: number;

        /**
         * Encodes the specified C2RS_GetCampMushroomRank message. Does not implicitly {@link Client2Server.C2RS_GetCampMushroomRank.verify|verify} messages.
         * @param m C2RS_GetCampMushroomRank message or plain object to encode
         * @param [w] Writer to encode to
         * @returns Writer
         */
        public static encode(m: Client2Server.IC2RS_GetCampMushroomRank, w?: $protobuf.Writer): $protobuf.Writer;
    }

    namespace C2RS_GetCampMushroomRank {

        /** N enum. */
        enum N {
            zero = 0,
            OpCode = 31024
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
