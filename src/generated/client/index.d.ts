
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model CourseType
 * 
 */
export type CourseType = $Result.DefaultSelection<Prisma.$CourseTypePayload>
/**
 * Model Content
 * 
 */
export type Content = $Result.DefaultSelection<Prisma.$ContentPayload>
/**
 * Model ContentChapter
 * 
 */
export type ContentChapter = $Result.DefaultSelection<Prisma.$ContentChapterPayload>
/**
 * Model PlatformConfig
 * 
 */
export type PlatformConfig = $Result.DefaultSelection<Prisma.$PlatformConfigPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more CourseTypes
 * const courseTypes = await prisma.courseType.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more CourseTypes
   * const courseTypes = await prisma.courseType.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.courseType`: Exposes CRUD operations for the **CourseType** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CourseTypes
    * const courseTypes = await prisma.courseType.findMany()
    * ```
    */
  get courseType(): Prisma.CourseTypeDelegate<ExtArgs>;

  /**
   * `prisma.content`: Exposes CRUD operations for the **Content** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contents
    * const contents = await prisma.content.findMany()
    * ```
    */
  get content(): Prisma.ContentDelegate<ExtArgs>;

  /**
   * `prisma.contentChapter`: Exposes CRUD operations for the **ContentChapter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ContentChapters
    * const contentChapters = await prisma.contentChapter.findMany()
    * ```
    */
  get contentChapter(): Prisma.ContentChapterDelegate<ExtArgs>;

  /**
   * `prisma.platformConfig`: Exposes CRUD operations for the **PlatformConfig** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PlatformConfigs
    * const platformConfigs = await prisma.platformConfig.findMany()
    * ```
    */
  get platformConfig(): Prisma.PlatformConfigDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    CourseType: 'CourseType',
    Content: 'Content',
    ContentChapter: 'ContentChapter',
    PlatformConfig: 'PlatformConfig'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "courseType" | "content" | "contentChapter" | "platformConfig"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      CourseType: {
        payload: Prisma.$CourseTypePayload<ExtArgs>
        fields: Prisma.CourseTypeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CourseTypeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CourseTypeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          findFirst: {
            args: Prisma.CourseTypeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CourseTypeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          findMany: {
            args: Prisma.CourseTypeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>[]
          }
          create: {
            args: Prisma.CourseTypeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          createMany: {
            args: Prisma.CourseTypeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CourseTypeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>[]
          }
          delete: {
            args: Prisma.CourseTypeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          update: {
            args: Prisma.CourseTypeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          deleteMany: {
            args: Prisma.CourseTypeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CourseTypeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CourseTypeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CourseTypePayload>
          }
          aggregate: {
            args: Prisma.CourseTypeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCourseType>
          }
          groupBy: {
            args: Prisma.CourseTypeGroupByArgs<ExtArgs>
            result: $Utils.Optional<CourseTypeGroupByOutputType>[]
          }
          count: {
            args: Prisma.CourseTypeCountArgs<ExtArgs>
            result: $Utils.Optional<CourseTypeCountAggregateOutputType> | number
          }
        }
      }
      Content: {
        payload: Prisma.$ContentPayload<ExtArgs>
        fields: Prisma.ContentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          findFirst: {
            args: Prisma.ContentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          findMany: {
            args: Prisma.ContentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>[]
          }
          create: {
            args: Prisma.ContentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          createMany: {
            args: Prisma.ContentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>[]
          }
          delete: {
            args: Prisma.ContentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          update: {
            args: Prisma.ContentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          deleteMany: {
            args: Prisma.ContentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ContentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentPayload>
          }
          aggregate: {
            args: Prisma.ContentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContent>
          }
          groupBy: {
            args: Prisma.ContentGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContentGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContentCountArgs<ExtArgs>
            result: $Utils.Optional<ContentCountAggregateOutputType> | number
          }
        }
      }
      ContentChapter: {
        payload: Prisma.$ContentChapterPayload<ExtArgs>
        fields: Prisma.ContentChapterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContentChapterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContentChapterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          findFirst: {
            args: Prisma.ContentChapterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContentChapterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          findMany: {
            args: Prisma.ContentChapterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>[]
          }
          create: {
            args: Prisma.ContentChapterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          createMany: {
            args: Prisma.ContentChapterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ContentChapterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>[]
          }
          delete: {
            args: Prisma.ContentChapterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          update: {
            args: Prisma.ContentChapterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          deleteMany: {
            args: Prisma.ContentChapterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContentChapterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ContentChapterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContentChapterPayload>
          }
          aggregate: {
            args: Prisma.ContentChapterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContentChapter>
          }
          groupBy: {
            args: Prisma.ContentChapterGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContentChapterGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContentChapterCountArgs<ExtArgs>
            result: $Utils.Optional<ContentChapterCountAggregateOutputType> | number
          }
        }
      }
      PlatformConfig: {
        payload: Prisma.$PlatformConfigPayload<ExtArgs>
        fields: Prisma.PlatformConfigFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlatformConfigFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlatformConfigFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          findFirst: {
            args: Prisma.PlatformConfigFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlatformConfigFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          findMany: {
            args: Prisma.PlatformConfigFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>[]
          }
          create: {
            args: Prisma.PlatformConfigCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          createMany: {
            args: Prisma.PlatformConfigCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlatformConfigCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>[]
          }
          delete: {
            args: Prisma.PlatformConfigDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          update: {
            args: Prisma.PlatformConfigUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          deleteMany: {
            args: Prisma.PlatformConfigDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlatformConfigUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PlatformConfigUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlatformConfigPayload>
          }
          aggregate: {
            args: Prisma.PlatformConfigAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlatformConfig>
          }
          groupBy: {
            args: Prisma.PlatformConfigGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlatformConfigGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlatformConfigCountArgs<ExtArgs>
            result: $Utils.Optional<PlatformConfigCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type CourseTypeCountOutputType
   */

  export type CourseTypeCountOutputType = {
    contents: number
  }

  export type CourseTypeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contents?: boolean | CourseTypeCountOutputTypeCountContentsArgs
  }

  // Custom InputTypes
  /**
   * CourseTypeCountOutputType without action
   */
  export type CourseTypeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseTypeCountOutputType
     */
    select?: CourseTypeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CourseTypeCountOutputType without action
   */
  export type CourseTypeCountOutputTypeCountContentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContentWhereInput
  }


  /**
   * Count Type ContentCountOutputType
   */

  export type ContentCountOutputType = {
    chapters: number
  }

  export type ContentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    chapters?: boolean | ContentCountOutputTypeCountChaptersArgs
  }

  // Custom InputTypes
  /**
   * ContentCountOutputType without action
   */
  export type ContentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentCountOutputType
     */
    select?: ContentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContentCountOutputType without action
   */
  export type ContentCountOutputTypeCountChaptersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContentChapterWhereInput
  }


  /**
   * Models
   */

  /**
   * Model CourseType
   */

  export type AggregateCourseType = {
    _count: CourseTypeCountAggregateOutputType | null
    _avg: CourseTypeAvgAggregateOutputType | null
    _sum: CourseTypeSumAggregateOutputType | null
    _min: CourseTypeMinAggregateOutputType | null
    _max: CourseTypeMaxAggregateOutputType | null
  }

  export type CourseTypeAvgAggregateOutputType = {
    id: number | null
  }

  export type CourseTypeSumAggregateOutputType = {
    id: number | null
  }

  export type CourseTypeMinAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    icon: string | null
    createdAt: Date | null
  }

  export type CourseTypeMaxAggregateOutputType = {
    id: number | null
    name: string | null
    description: string | null
    icon: string | null
    createdAt: Date | null
  }

  export type CourseTypeCountAggregateOutputType = {
    id: number
    name: number
    description: number
    icon: number
    createdAt: number
    _all: number
  }


  export type CourseTypeAvgAggregateInputType = {
    id?: true
  }

  export type CourseTypeSumAggregateInputType = {
    id?: true
  }

  export type CourseTypeMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    icon?: true
    createdAt?: true
  }

  export type CourseTypeMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    icon?: true
    createdAt?: true
  }

  export type CourseTypeCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    icon?: true
    createdAt?: true
    _all?: true
  }

  export type CourseTypeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CourseType to aggregate.
     */
    where?: CourseTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CourseTypes to fetch.
     */
    orderBy?: CourseTypeOrderByWithRelationInput | CourseTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CourseTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CourseTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CourseTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CourseTypes
    **/
    _count?: true | CourseTypeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CourseTypeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CourseTypeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CourseTypeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CourseTypeMaxAggregateInputType
  }

  export type GetCourseTypeAggregateType<T extends CourseTypeAggregateArgs> = {
        [P in keyof T & keyof AggregateCourseType]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCourseType[P]>
      : GetScalarType<T[P], AggregateCourseType[P]>
  }




  export type CourseTypeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CourseTypeWhereInput
    orderBy?: CourseTypeOrderByWithAggregationInput | CourseTypeOrderByWithAggregationInput[]
    by: CourseTypeScalarFieldEnum[] | CourseTypeScalarFieldEnum
    having?: CourseTypeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CourseTypeCountAggregateInputType | true
    _avg?: CourseTypeAvgAggregateInputType
    _sum?: CourseTypeSumAggregateInputType
    _min?: CourseTypeMinAggregateInputType
    _max?: CourseTypeMaxAggregateInputType
  }

  export type CourseTypeGroupByOutputType = {
    id: number
    name: string
    description: string | null
    icon: string | null
    createdAt: Date
    _count: CourseTypeCountAggregateOutputType | null
    _avg: CourseTypeAvgAggregateOutputType | null
    _sum: CourseTypeSumAggregateOutputType | null
    _min: CourseTypeMinAggregateOutputType | null
    _max: CourseTypeMaxAggregateOutputType | null
  }

  type GetCourseTypeGroupByPayload<T extends CourseTypeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CourseTypeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CourseTypeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CourseTypeGroupByOutputType[P]>
            : GetScalarType<T[P], CourseTypeGroupByOutputType[P]>
        }
      >
    >


  export type CourseTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    icon?: boolean
    createdAt?: boolean
    contents?: boolean | CourseType$contentsArgs<ExtArgs>
    _count?: boolean | CourseTypeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["courseType"]>

  export type CourseTypeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    icon?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["courseType"]>

  export type CourseTypeSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    icon?: boolean
    createdAt?: boolean
  }

  export type CourseTypeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contents?: boolean | CourseType$contentsArgs<ExtArgs>
    _count?: boolean | CourseTypeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CourseTypeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CourseTypePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CourseType"
    objects: {
      contents: Prisma.$ContentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      description: string | null
      icon: string | null
      createdAt: Date
    }, ExtArgs["result"]["courseType"]>
    composites: {}
  }

  type CourseTypeGetPayload<S extends boolean | null | undefined | CourseTypeDefaultArgs> = $Result.GetResult<Prisma.$CourseTypePayload, S>

  type CourseTypeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CourseTypeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CourseTypeCountAggregateInputType | true
    }

  export interface CourseTypeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CourseType'], meta: { name: 'CourseType' } }
    /**
     * Find zero or one CourseType that matches the filter.
     * @param {CourseTypeFindUniqueArgs} args - Arguments to find a CourseType
     * @example
     * // Get one CourseType
     * const courseType = await prisma.courseType.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CourseTypeFindUniqueArgs>(args: SelectSubset<T, CourseTypeFindUniqueArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CourseType that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CourseTypeFindUniqueOrThrowArgs} args - Arguments to find a CourseType
     * @example
     * // Get one CourseType
     * const courseType = await prisma.courseType.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CourseTypeFindUniqueOrThrowArgs>(args: SelectSubset<T, CourseTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CourseType that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeFindFirstArgs} args - Arguments to find a CourseType
     * @example
     * // Get one CourseType
     * const courseType = await prisma.courseType.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CourseTypeFindFirstArgs>(args?: SelectSubset<T, CourseTypeFindFirstArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CourseType that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeFindFirstOrThrowArgs} args - Arguments to find a CourseType
     * @example
     * // Get one CourseType
     * const courseType = await prisma.courseType.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CourseTypeFindFirstOrThrowArgs>(args?: SelectSubset<T, CourseTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CourseTypes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CourseTypes
     * const courseTypes = await prisma.courseType.findMany()
     * 
     * // Get first 10 CourseTypes
     * const courseTypes = await prisma.courseType.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const courseTypeWithIdOnly = await prisma.courseType.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CourseTypeFindManyArgs>(args?: SelectSubset<T, CourseTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CourseType.
     * @param {CourseTypeCreateArgs} args - Arguments to create a CourseType.
     * @example
     * // Create one CourseType
     * const CourseType = await prisma.courseType.create({
     *   data: {
     *     // ... data to create a CourseType
     *   }
     * })
     * 
     */
    create<T extends CourseTypeCreateArgs>(args: SelectSubset<T, CourseTypeCreateArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CourseTypes.
     * @param {CourseTypeCreateManyArgs} args - Arguments to create many CourseTypes.
     * @example
     * // Create many CourseTypes
     * const courseType = await prisma.courseType.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CourseTypeCreateManyArgs>(args?: SelectSubset<T, CourseTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CourseTypes and returns the data saved in the database.
     * @param {CourseTypeCreateManyAndReturnArgs} args - Arguments to create many CourseTypes.
     * @example
     * // Create many CourseTypes
     * const courseType = await prisma.courseType.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CourseTypes and only return the `id`
     * const courseTypeWithIdOnly = await prisma.courseType.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CourseTypeCreateManyAndReturnArgs>(args?: SelectSubset<T, CourseTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CourseType.
     * @param {CourseTypeDeleteArgs} args - Arguments to delete one CourseType.
     * @example
     * // Delete one CourseType
     * const CourseType = await prisma.courseType.delete({
     *   where: {
     *     // ... filter to delete one CourseType
     *   }
     * })
     * 
     */
    delete<T extends CourseTypeDeleteArgs>(args: SelectSubset<T, CourseTypeDeleteArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CourseType.
     * @param {CourseTypeUpdateArgs} args - Arguments to update one CourseType.
     * @example
     * // Update one CourseType
     * const courseType = await prisma.courseType.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CourseTypeUpdateArgs>(args: SelectSubset<T, CourseTypeUpdateArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CourseTypes.
     * @param {CourseTypeDeleteManyArgs} args - Arguments to filter CourseTypes to delete.
     * @example
     * // Delete a few CourseTypes
     * const { count } = await prisma.courseType.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CourseTypeDeleteManyArgs>(args?: SelectSubset<T, CourseTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CourseTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CourseTypes
     * const courseType = await prisma.courseType.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CourseTypeUpdateManyArgs>(args: SelectSubset<T, CourseTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CourseType.
     * @param {CourseTypeUpsertArgs} args - Arguments to update or create a CourseType.
     * @example
     * // Update or create a CourseType
     * const courseType = await prisma.courseType.upsert({
     *   create: {
     *     // ... data to create a CourseType
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CourseType we want to update
     *   }
     * })
     */
    upsert<T extends CourseTypeUpsertArgs>(args: SelectSubset<T, CourseTypeUpsertArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CourseTypes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeCountArgs} args - Arguments to filter CourseTypes to count.
     * @example
     * // Count the number of CourseTypes
     * const count = await prisma.courseType.count({
     *   where: {
     *     // ... the filter for the CourseTypes we want to count
     *   }
     * })
    **/
    count<T extends CourseTypeCountArgs>(
      args?: Subset<T, CourseTypeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CourseTypeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CourseType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CourseTypeAggregateArgs>(args: Subset<T, CourseTypeAggregateArgs>): Prisma.PrismaPromise<GetCourseTypeAggregateType<T>>

    /**
     * Group by CourseType.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CourseTypeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CourseTypeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CourseTypeGroupByArgs['orderBy'] }
        : { orderBy?: CourseTypeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CourseTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCourseTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CourseType model
   */
  readonly fields: CourseTypeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CourseType.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CourseTypeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contents<T extends CourseType$contentsArgs<ExtArgs> = {}>(args?: Subset<T, CourseType$contentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CourseType model
   */ 
  interface CourseTypeFieldRefs {
    readonly id: FieldRef<"CourseType", 'Int'>
    readonly name: FieldRef<"CourseType", 'String'>
    readonly description: FieldRef<"CourseType", 'String'>
    readonly icon: FieldRef<"CourseType", 'String'>
    readonly createdAt: FieldRef<"CourseType", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CourseType findUnique
   */
  export type CourseTypeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter, which CourseType to fetch.
     */
    where: CourseTypeWhereUniqueInput
  }

  /**
   * CourseType findUniqueOrThrow
   */
  export type CourseTypeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter, which CourseType to fetch.
     */
    where: CourseTypeWhereUniqueInput
  }

  /**
   * CourseType findFirst
   */
  export type CourseTypeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter, which CourseType to fetch.
     */
    where?: CourseTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CourseTypes to fetch.
     */
    orderBy?: CourseTypeOrderByWithRelationInput | CourseTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CourseTypes.
     */
    cursor?: CourseTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CourseTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CourseTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CourseTypes.
     */
    distinct?: CourseTypeScalarFieldEnum | CourseTypeScalarFieldEnum[]
  }

  /**
   * CourseType findFirstOrThrow
   */
  export type CourseTypeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter, which CourseType to fetch.
     */
    where?: CourseTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CourseTypes to fetch.
     */
    orderBy?: CourseTypeOrderByWithRelationInput | CourseTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CourseTypes.
     */
    cursor?: CourseTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CourseTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CourseTypes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CourseTypes.
     */
    distinct?: CourseTypeScalarFieldEnum | CourseTypeScalarFieldEnum[]
  }

  /**
   * CourseType findMany
   */
  export type CourseTypeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter, which CourseTypes to fetch.
     */
    where?: CourseTypeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CourseTypes to fetch.
     */
    orderBy?: CourseTypeOrderByWithRelationInput | CourseTypeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CourseTypes.
     */
    cursor?: CourseTypeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CourseTypes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CourseTypes.
     */
    skip?: number
    distinct?: CourseTypeScalarFieldEnum | CourseTypeScalarFieldEnum[]
  }

  /**
   * CourseType create
   */
  export type CourseTypeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * The data needed to create a CourseType.
     */
    data: XOR<CourseTypeCreateInput, CourseTypeUncheckedCreateInput>
  }

  /**
   * CourseType createMany
   */
  export type CourseTypeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CourseTypes.
     */
    data: CourseTypeCreateManyInput | CourseTypeCreateManyInput[]
  }

  /**
   * CourseType createManyAndReturn
   */
  export type CourseTypeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CourseTypes.
     */
    data: CourseTypeCreateManyInput | CourseTypeCreateManyInput[]
  }

  /**
   * CourseType update
   */
  export type CourseTypeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * The data needed to update a CourseType.
     */
    data: XOR<CourseTypeUpdateInput, CourseTypeUncheckedUpdateInput>
    /**
     * Choose, which CourseType to update.
     */
    where: CourseTypeWhereUniqueInput
  }

  /**
   * CourseType updateMany
   */
  export type CourseTypeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CourseTypes.
     */
    data: XOR<CourseTypeUpdateManyMutationInput, CourseTypeUncheckedUpdateManyInput>
    /**
     * Filter which CourseTypes to update
     */
    where?: CourseTypeWhereInput
  }

  /**
   * CourseType upsert
   */
  export type CourseTypeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * The filter to search for the CourseType to update in case it exists.
     */
    where: CourseTypeWhereUniqueInput
    /**
     * In case the CourseType found by the `where` argument doesn't exist, create a new CourseType with this data.
     */
    create: XOR<CourseTypeCreateInput, CourseTypeUncheckedCreateInput>
    /**
     * In case the CourseType was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CourseTypeUpdateInput, CourseTypeUncheckedUpdateInput>
  }

  /**
   * CourseType delete
   */
  export type CourseTypeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
    /**
     * Filter which CourseType to delete.
     */
    where: CourseTypeWhereUniqueInput
  }

  /**
   * CourseType deleteMany
   */
  export type CourseTypeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CourseTypes to delete
     */
    where?: CourseTypeWhereInput
  }

  /**
   * CourseType.contents
   */
  export type CourseType$contentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    where?: ContentWhereInput
    orderBy?: ContentOrderByWithRelationInput | ContentOrderByWithRelationInput[]
    cursor?: ContentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContentScalarFieldEnum | ContentScalarFieldEnum[]
  }

  /**
   * CourseType without action
   */
  export type CourseTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CourseType
     */
    select?: CourseTypeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CourseTypeInclude<ExtArgs> | null
  }


  /**
   * Model Content
   */

  export type AggregateContent = {
    _count: ContentCountAggregateOutputType | null
    _avg: ContentAvgAggregateOutputType | null
    _sum: ContentSumAggregateOutputType | null
    _min: ContentMinAggregateOutputType | null
    _max: ContentMaxAggregateOutputType | null
  }

  export type ContentAvgAggregateOutputType = {
    id: number | null
    courseTypeId: number | null
  }

  export type ContentSumAggregateOutputType = {
    id: number | null
    courseTypeId: number | null
  }

  export type ContentMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    type: string | null
    fileUrl: string | null
    thumbnailUrl: string | null
    courseTypeId: number | null
    status: string | null
    createdAt: Date | null
  }

  export type ContentMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    type: string | null
    fileUrl: string | null
    thumbnailUrl: string | null
    courseTypeId: number | null
    status: string | null
    createdAt: Date | null
  }

  export type ContentCountAggregateOutputType = {
    id: number
    title: number
    description: number
    type: number
    fileUrl: number
    thumbnailUrl: number
    courseTypeId: number
    status: number
    createdAt: number
    _all: number
  }


  export type ContentAvgAggregateInputType = {
    id?: true
    courseTypeId?: true
  }

  export type ContentSumAggregateInputType = {
    id?: true
    courseTypeId?: true
  }

  export type ContentMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    type?: true
    fileUrl?: true
    thumbnailUrl?: true
    courseTypeId?: true
    status?: true
    createdAt?: true
  }

  export type ContentMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    type?: true
    fileUrl?: true
    thumbnailUrl?: true
    courseTypeId?: true
    status?: true
    createdAt?: true
  }

  export type ContentCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    type?: true
    fileUrl?: true
    thumbnailUrl?: true
    courseTypeId?: true
    status?: true
    createdAt?: true
    _all?: true
  }

  export type ContentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Content to aggregate.
     */
    where?: ContentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contents to fetch.
     */
    orderBy?: ContentOrderByWithRelationInput | ContentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contents
    **/
    _count?: true | ContentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContentMaxAggregateInputType
  }

  export type GetContentAggregateType<T extends ContentAggregateArgs> = {
        [P in keyof T & keyof AggregateContent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContent[P]>
      : GetScalarType<T[P], AggregateContent[P]>
  }




  export type ContentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContentWhereInput
    orderBy?: ContentOrderByWithAggregationInput | ContentOrderByWithAggregationInput[]
    by: ContentScalarFieldEnum[] | ContentScalarFieldEnum
    having?: ContentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContentCountAggregateInputType | true
    _avg?: ContentAvgAggregateInputType
    _sum?: ContentSumAggregateInputType
    _min?: ContentMinAggregateInputType
    _max?: ContentMaxAggregateInputType
  }

  export type ContentGroupByOutputType = {
    id: number
    title: string
    description: string | null
    type: string
    fileUrl: string
    thumbnailUrl: string | null
    courseTypeId: number
    status: string
    createdAt: Date
    _count: ContentCountAggregateOutputType | null
    _avg: ContentAvgAggregateOutputType | null
    _sum: ContentSumAggregateOutputType | null
    _min: ContentMinAggregateOutputType | null
    _max: ContentMaxAggregateOutputType | null
  }

  type GetContentGroupByPayload<T extends ContentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContentGroupByOutputType[P]>
            : GetScalarType<T[P], ContentGroupByOutputType[P]>
        }
      >
    >


  export type ContentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    fileUrl?: boolean
    thumbnailUrl?: boolean
    courseTypeId?: boolean
    status?: boolean
    createdAt?: boolean
    courseType?: boolean | CourseTypeDefaultArgs<ExtArgs>
    chapters?: boolean | Content$chaptersArgs<ExtArgs>
    _count?: boolean | ContentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["content"]>

  export type ContentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    fileUrl?: boolean
    thumbnailUrl?: boolean
    courseTypeId?: boolean
    status?: boolean
    createdAt?: boolean
    courseType?: boolean | CourseTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["content"]>

  export type ContentSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    type?: boolean
    fileUrl?: boolean
    thumbnailUrl?: boolean
    courseTypeId?: boolean
    status?: boolean
    createdAt?: boolean
  }

  export type ContentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    courseType?: boolean | CourseTypeDefaultArgs<ExtArgs>
    chapters?: boolean | Content$chaptersArgs<ExtArgs>
    _count?: boolean | ContentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ContentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    courseType?: boolean | CourseTypeDefaultArgs<ExtArgs>
  }

  export type $ContentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Content"
    objects: {
      courseType: Prisma.$CourseTypePayload<ExtArgs>
      chapters: Prisma.$ContentChapterPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      type: string
      fileUrl: string
      thumbnailUrl: string | null
      courseTypeId: number
      status: string
      createdAt: Date
    }, ExtArgs["result"]["content"]>
    composites: {}
  }

  type ContentGetPayload<S extends boolean | null | undefined | ContentDefaultArgs> = $Result.GetResult<Prisma.$ContentPayload, S>

  type ContentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ContentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ContentCountAggregateInputType | true
    }

  export interface ContentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Content'], meta: { name: 'Content' } }
    /**
     * Find zero or one Content that matches the filter.
     * @param {ContentFindUniqueArgs} args - Arguments to find a Content
     * @example
     * // Get one Content
     * const content = await prisma.content.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContentFindUniqueArgs>(args: SelectSubset<T, ContentFindUniqueArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Content that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ContentFindUniqueOrThrowArgs} args - Arguments to find a Content
     * @example
     * // Get one Content
     * const content = await prisma.content.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContentFindUniqueOrThrowArgs>(args: SelectSubset<T, ContentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Content that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentFindFirstArgs} args - Arguments to find a Content
     * @example
     * // Get one Content
     * const content = await prisma.content.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContentFindFirstArgs>(args?: SelectSubset<T, ContentFindFirstArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Content that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentFindFirstOrThrowArgs} args - Arguments to find a Content
     * @example
     * // Get one Content
     * const content = await prisma.content.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContentFindFirstOrThrowArgs>(args?: SelectSubset<T, ContentFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Contents that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contents
     * const contents = await prisma.content.findMany()
     * 
     * // Get first 10 Contents
     * const contents = await prisma.content.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contentWithIdOnly = await prisma.content.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContentFindManyArgs>(args?: SelectSubset<T, ContentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Content.
     * @param {ContentCreateArgs} args - Arguments to create a Content.
     * @example
     * // Create one Content
     * const Content = await prisma.content.create({
     *   data: {
     *     // ... data to create a Content
     *   }
     * })
     * 
     */
    create<T extends ContentCreateArgs>(args: SelectSubset<T, ContentCreateArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Contents.
     * @param {ContentCreateManyArgs} args - Arguments to create many Contents.
     * @example
     * // Create many Contents
     * const content = await prisma.content.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContentCreateManyArgs>(args?: SelectSubset<T, ContentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Contents and returns the data saved in the database.
     * @param {ContentCreateManyAndReturnArgs} args - Arguments to create many Contents.
     * @example
     * // Create many Contents
     * const content = await prisma.content.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Contents and only return the `id`
     * const contentWithIdOnly = await prisma.content.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContentCreateManyAndReturnArgs>(args?: SelectSubset<T, ContentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Content.
     * @param {ContentDeleteArgs} args - Arguments to delete one Content.
     * @example
     * // Delete one Content
     * const Content = await prisma.content.delete({
     *   where: {
     *     // ... filter to delete one Content
     *   }
     * })
     * 
     */
    delete<T extends ContentDeleteArgs>(args: SelectSubset<T, ContentDeleteArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Content.
     * @param {ContentUpdateArgs} args - Arguments to update one Content.
     * @example
     * // Update one Content
     * const content = await prisma.content.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContentUpdateArgs>(args: SelectSubset<T, ContentUpdateArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Contents.
     * @param {ContentDeleteManyArgs} args - Arguments to filter Contents to delete.
     * @example
     * // Delete a few Contents
     * const { count } = await prisma.content.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContentDeleteManyArgs>(args?: SelectSubset<T, ContentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contents
     * const content = await prisma.content.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContentUpdateManyArgs>(args: SelectSubset<T, ContentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Content.
     * @param {ContentUpsertArgs} args - Arguments to update or create a Content.
     * @example
     * // Update or create a Content
     * const content = await prisma.content.upsert({
     *   create: {
     *     // ... data to create a Content
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Content we want to update
     *   }
     * })
     */
    upsert<T extends ContentUpsertArgs>(args: SelectSubset<T, ContentUpsertArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Contents.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentCountArgs} args - Arguments to filter Contents to count.
     * @example
     * // Count the number of Contents
     * const count = await prisma.content.count({
     *   where: {
     *     // ... the filter for the Contents we want to count
     *   }
     * })
    **/
    count<T extends ContentCountArgs>(
      args?: Subset<T, ContentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Content.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContentAggregateArgs>(args: Subset<T, ContentAggregateArgs>): Prisma.PrismaPromise<GetContentAggregateType<T>>

    /**
     * Group by Content.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContentGroupByArgs['orderBy'] }
        : { orderBy?: ContentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Content model
   */
  readonly fields: ContentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Content.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    courseType<T extends CourseTypeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CourseTypeDefaultArgs<ExtArgs>>): Prisma__CourseTypeClient<$Result.GetResult<Prisma.$CourseTypePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    chapters<T extends Content$chaptersArgs<ExtArgs> = {}>(args?: Subset<T, Content$chaptersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Content model
   */ 
  interface ContentFieldRefs {
    readonly id: FieldRef<"Content", 'Int'>
    readonly title: FieldRef<"Content", 'String'>
    readonly description: FieldRef<"Content", 'String'>
    readonly type: FieldRef<"Content", 'String'>
    readonly fileUrl: FieldRef<"Content", 'String'>
    readonly thumbnailUrl: FieldRef<"Content", 'String'>
    readonly courseTypeId: FieldRef<"Content", 'Int'>
    readonly status: FieldRef<"Content", 'String'>
    readonly createdAt: FieldRef<"Content", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Content findUnique
   */
  export type ContentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter, which Content to fetch.
     */
    where: ContentWhereUniqueInput
  }

  /**
   * Content findUniqueOrThrow
   */
  export type ContentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter, which Content to fetch.
     */
    where: ContentWhereUniqueInput
  }

  /**
   * Content findFirst
   */
  export type ContentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter, which Content to fetch.
     */
    where?: ContentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contents to fetch.
     */
    orderBy?: ContentOrderByWithRelationInput | ContentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contents.
     */
    cursor?: ContentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contents.
     */
    distinct?: ContentScalarFieldEnum | ContentScalarFieldEnum[]
  }

  /**
   * Content findFirstOrThrow
   */
  export type ContentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter, which Content to fetch.
     */
    where?: ContentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contents to fetch.
     */
    orderBy?: ContentOrderByWithRelationInput | ContentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contents.
     */
    cursor?: ContentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contents.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contents.
     */
    distinct?: ContentScalarFieldEnum | ContentScalarFieldEnum[]
  }

  /**
   * Content findMany
   */
  export type ContentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter, which Contents to fetch.
     */
    where?: ContentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contents to fetch.
     */
    orderBy?: ContentOrderByWithRelationInput | ContentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contents.
     */
    cursor?: ContentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contents from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contents.
     */
    skip?: number
    distinct?: ContentScalarFieldEnum | ContentScalarFieldEnum[]
  }

  /**
   * Content create
   */
  export type ContentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * The data needed to create a Content.
     */
    data: XOR<ContentCreateInput, ContentUncheckedCreateInput>
  }

  /**
   * Content createMany
   */
  export type ContentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contents.
     */
    data: ContentCreateManyInput | ContentCreateManyInput[]
  }

  /**
   * Content createManyAndReturn
   */
  export type ContentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Contents.
     */
    data: ContentCreateManyInput | ContentCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Content update
   */
  export type ContentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * The data needed to update a Content.
     */
    data: XOR<ContentUpdateInput, ContentUncheckedUpdateInput>
    /**
     * Choose, which Content to update.
     */
    where: ContentWhereUniqueInput
  }

  /**
   * Content updateMany
   */
  export type ContentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contents.
     */
    data: XOR<ContentUpdateManyMutationInput, ContentUncheckedUpdateManyInput>
    /**
     * Filter which Contents to update
     */
    where?: ContentWhereInput
  }

  /**
   * Content upsert
   */
  export type ContentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * The filter to search for the Content to update in case it exists.
     */
    where: ContentWhereUniqueInput
    /**
     * In case the Content found by the `where` argument doesn't exist, create a new Content with this data.
     */
    create: XOR<ContentCreateInput, ContentUncheckedCreateInput>
    /**
     * In case the Content was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContentUpdateInput, ContentUncheckedUpdateInput>
  }

  /**
   * Content delete
   */
  export type ContentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
    /**
     * Filter which Content to delete.
     */
    where: ContentWhereUniqueInput
  }

  /**
   * Content deleteMany
   */
  export type ContentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contents to delete
     */
    where?: ContentWhereInput
  }

  /**
   * Content.chapters
   */
  export type Content$chaptersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    where?: ContentChapterWhereInput
    orderBy?: ContentChapterOrderByWithRelationInput | ContentChapterOrderByWithRelationInput[]
    cursor?: ContentChapterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContentChapterScalarFieldEnum | ContentChapterScalarFieldEnum[]
  }

  /**
   * Content without action
   */
  export type ContentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Content
     */
    select?: ContentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentInclude<ExtArgs> | null
  }


  /**
   * Model ContentChapter
   */

  export type AggregateContentChapter = {
    _count: ContentChapterCountAggregateOutputType | null
    _avg: ContentChapterAvgAggregateOutputType | null
    _sum: ContentChapterSumAggregateOutputType | null
    _min: ContentChapterMinAggregateOutputType | null
    _max: ContentChapterMaxAggregateOutputType | null
  }

  export type ContentChapterAvgAggregateOutputType = {
    id: number | null
    contentId: number | null
  }

  export type ContentChapterSumAggregateOutputType = {
    id: number | null
    contentId: number | null
  }

  export type ContentChapterMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    videoUrl: string | null
    pdfUrl: string | null
    pptUrl: string | null
    contentId: number | null
    createdAt: Date | null
  }

  export type ContentChapterMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    videoUrl: string | null
    pdfUrl: string | null
    pptUrl: string | null
    contentId: number | null
    createdAt: Date | null
  }

  export type ContentChapterCountAggregateOutputType = {
    id: number
    title: number
    description: number
    videoUrl: number
    pdfUrl: number
    pptUrl: number
    contentId: number
    createdAt: number
    _all: number
  }


  export type ContentChapterAvgAggregateInputType = {
    id?: true
    contentId?: true
  }

  export type ContentChapterSumAggregateInputType = {
    id?: true
    contentId?: true
  }

  export type ContentChapterMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    videoUrl?: true
    pdfUrl?: true
    pptUrl?: true
    contentId?: true
    createdAt?: true
  }

  export type ContentChapterMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    videoUrl?: true
    pdfUrl?: true
    pptUrl?: true
    contentId?: true
    createdAt?: true
  }

  export type ContentChapterCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    videoUrl?: true
    pdfUrl?: true
    pptUrl?: true
    contentId?: true
    createdAt?: true
    _all?: true
  }

  export type ContentChapterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContentChapter to aggregate.
     */
    where?: ContentChapterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContentChapters to fetch.
     */
    orderBy?: ContentChapterOrderByWithRelationInput | ContentChapterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContentChapterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContentChapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContentChapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ContentChapters
    **/
    _count?: true | ContentChapterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContentChapterAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContentChapterSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContentChapterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContentChapterMaxAggregateInputType
  }

  export type GetContentChapterAggregateType<T extends ContentChapterAggregateArgs> = {
        [P in keyof T & keyof AggregateContentChapter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContentChapter[P]>
      : GetScalarType<T[P], AggregateContentChapter[P]>
  }




  export type ContentChapterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContentChapterWhereInput
    orderBy?: ContentChapterOrderByWithAggregationInput | ContentChapterOrderByWithAggregationInput[]
    by: ContentChapterScalarFieldEnum[] | ContentChapterScalarFieldEnum
    having?: ContentChapterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContentChapterCountAggregateInputType | true
    _avg?: ContentChapterAvgAggregateInputType
    _sum?: ContentChapterSumAggregateInputType
    _min?: ContentChapterMinAggregateInputType
    _max?: ContentChapterMaxAggregateInputType
  }

  export type ContentChapterGroupByOutputType = {
    id: number
    title: string
    description: string | null
    videoUrl: string | null
    pdfUrl: string | null
    pptUrl: string | null
    contentId: number
    createdAt: Date
    _count: ContentChapterCountAggregateOutputType | null
    _avg: ContentChapterAvgAggregateOutputType | null
    _sum: ContentChapterSumAggregateOutputType | null
    _min: ContentChapterMinAggregateOutputType | null
    _max: ContentChapterMaxAggregateOutputType | null
  }

  type GetContentChapterGroupByPayload<T extends ContentChapterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContentChapterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContentChapterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContentChapterGroupByOutputType[P]>
            : GetScalarType<T[P], ContentChapterGroupByOutputType[P]>
        }
      >
    >


  export type ContentChapterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    videoUrl?: boolean
    pdfUrl?: boolean
    pptUrl?: boolean
    contentId?: boolean
    createdAt?: boolean
    content?: boolean | ContentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contentChapter"]>

  export type ContentChapterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    videoUrl?: boolean
    pdfUrl?: boolean
    pptUrl?: boolean
    contentId?: boolean
    createdAt?: boolean
    content?: boolean | ContentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contentChapter"]>

  export type ContentChapterSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    videoUrl?: boolean
    pdfUrl?: boolean
    pptUrl?: boolean
    contentId?: boolean
    createdAt?: boolean
  }

  export type ContentChapterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    content?: boolean | ContentDefaultArgs<ExtArgs>
  }
  export type ContentChapterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    content?: boolean | ContentDefaultArgs<ExtArgs>
  }

  export type $ContentChapterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ContentChapter"
    objects: {
      content: Prisma.$ContentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      videoUrl: string | null
      pdfUrl: string | null
      pptUrl: string | null
      contentId: number
      createdAt: Date
    }, ExtArgs["result"]["contentChapter"]>
    composites: {}
  }

  type ContentChapterGetPayload<S extends boolean | null | undefined | ContentChapterDefaultArgs> = $Result.GetResult<Prisma.$ContentChapterPayload, S>

  type ContentChapterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ContentChapterFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ContentChapterCountAggregateInputType | true
    }

  export interface ContentChapterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ContentChapter'], meta: { name: 'ContentChapter' } }
    /**
     * Find zero or one ContentChapter that matches the filter.
     * @param {ContentChapterFindUniqueArgs} args - Arguments to find a ContentChapter
     * @example
     * // Get one ContentChapter
     * const contentChapter = await prisma.contentChapter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContentChapterFindUniqueArgs>(args: SelectSubset<T, ContentChapterFindUniqueArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ContentChapter that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ContentChapterFindUniqueOrThrowArgs} args - Arguments to find a ContentChapter
     * @example
     * // Get one ContentChapter
     * const contentChapter = await prisma.contentChapter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContentChapterFindUniqueOrThrowArgs>(args: SelectSubset<T, ContentChapterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ContentChapter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterFindFirstArgs} args - Arguments to find a ContentChapter
     * @example
     * // Get one ContentChapter
     * const contentChapter = await prisma.contentChapter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContentChapterFindFirstArgs>(args?: SelectSubset<T, ContentChapterFindFirstArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ContentChapter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterFindFirstOrThrowArgs} args - Arguments to find a ContentChapter
     * @example
     * // Get one ContentChapter
     * const contentChapter = await prisma.contentChapter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContentChapterFindFirstOrThrowArgs>(args?: SelectSubset<T, ContentChapterFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ContentChapters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ContentChapters
     * const contentChapters = await prisma.contentChapter.findMany()
     * 
     * // Get first 10 ContentChapters
     * const contentChapters = await prisma.contentChapter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contentChapterWithIdOnly = await prisma.contentChapter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContentChapterFindManyArgs>(args?: SelectSubset<T, ContentChapterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ContentChapter.
     * @param {ContentChapterCreateArgs} args - Arguments to create a ContentChapter.
     * @example
     * // Create one ContentChapter
     * const ContentChapter = await prisma.contentChapter.create({
     *   data: {
     *     // ... data to create a ContentChapter
     *   }
     * })
     * 
     */
    create<T extends ContentChapterCreateArgs>(args: SelectSubset<T, ContentChapterCreateArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ContentChapters.
     * @param {ContentChapterCreateManyArgs} args - Arguments to create many ContentChapters.
     * @example
     * // Create many ContentChapters
     * const contentChapter = await prisma.contentChapter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContentChapterCreateManyArgs>(args?: SelectSubset<T, ContentChapterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ContentChapters and returns the data saved in the database.
     * @param {ContentChapterCreateManyAndReturnArgs} args - Arguments to create many ContentChapters.
     * @example
     * // Create many ContentChapters
     * const contentChapter = await prisma.contentChapter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ContentChapters and only return the `id`
     * const contentChapterWithIdOnly = await prisma.contentChapter.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ContentChapterCreateManyAndReturnArgs>(args?: SelectSubset<T, ContentChapterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ContentChapter.
     * @param {ContentChapterDeleteArgs} args - Arguments to delete one ContentChapter.
     * @example
     * // Delete one ContentChapter
     * const ContentChapter = await prisma.contentChapter.delete({
     *   where: {
     *     // ... filter to delete one ContentChapter
     *   }
     * })
     * 
     */
    delete<T extends ContentChapterDeleteArgs>(args: SelectSubset<T, ContentChapterDeleteArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ContentChapter.
     * @param {ContentChapterUpdateArgs} args - Arguments to update one ContentChapter.
     * @example
     * // Update one ContentChapter
     * const contentChapter = await prisma.contentChapter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContentChapterUpdateArgs>(args: SelectSubset<T, ContentChapterUpdateArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ContentChapters.
     * @param {ContentChapterDeleteManyArgs} args - Arguments to filter ContentChapters to delete.
     * @example
     * // Delete a few ContentChapters
     * const { count } = await prisma.contentChapter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContentChapterDeleteManyArgs>(args?: SelectSubset<T, ContentChapterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ContentChapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ContentChapters
     * const contentChapter = await prisma.contentChapter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContentChapterUpdateManyArgs>(args: SelectSubset<T, ContentChapterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ContentChapter.
     * @param {ContentChapterUpsertArgs} args - Arguments to update or create a ContentChapter.
     * @example
     * // Update or create a ContentChapter
     * const contentChapter = await prisma.contentChapter.upsert({
     *   create: {
     *     // ... data to create a ContentChapter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ContentChapter we want to update
     *   }
     * })
     */
    upsert<T extends ContentChapterUpsertArgs>(args: SelectSubset<T, ContentChapterUpsertArgs<ExtArgs>>): Prisma__ContentChapterClient<$Result.GetResult<Prisma.$ContentChapterPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ContentChapters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterCountArgs} args - Arguments to filter ContentChapters to count.
     * @example
     * // Count the number of ContentChapters
     * const count = await prisma.contentChapter.count({
     *   where: {
     *     // ... the filter for the ContentChapters we want to count
     *   }
     * })
    **/
    count<T extends ContentChapterCountArgs>(
      args?: Subset<T, ContentChapterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContentChapterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ContentChapter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContentChapterAggregateArgs>(args: Subset<T, ContentChapterAggregateArgs>): Prisma.PrismaPromise<GetContentChapterAggregateType<T>>

    /**
     * Group by ContentChapter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContentChapterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContentChapterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContentChapterGroupByArgs['orderBy'] }
        : { orderBy?: ContentChapterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContentChapterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContentChapterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ContentChapter model
   */
  readonly fields: ContentChapterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ContentChapter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContentChapterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    content<T extends ContentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContentDefaultArgs<ExtArgs>>): Prisma__ContentClient<$Result.GetResult<Prisma.$ContentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ContentChapter model
   */ 
  interface ContentChapterFieldRefs {
    readonly id: FieldRef<"ContentChapter", 'Int'>
    readonly title: FieldRef<"ContentChapter", 'String'>
    readonly description: FieldRef<"ContentChapter", 'String'>
    readonly videoUrl: FieldRef<"ContentChapter", 'String'>
    readonly pdfUrl: FieldRef<"ContentChapter", 'String'>
    readonly pptUrl: FieldRef<"ContentChapter", 'String'>
    readonly contentId: FieldRef<"ContentChapter", 'Int'>
    readonly createdAt: FieldRef<"ContentChapter", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ContentChapter findUnique
   */
  export type ContentChapterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter, which ContentChapter to fetch.
     */
    where: ContentChapterWhereUniqueInput
  }

  /**
   * ContentChapter findUniqueOrThrow
   */
  export type ContentChapterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter, which ContentChapter to fetch.
     */
    where: ContentChapterWhereUniqueInput
  }

  /**
   * ContentChapter findFirst
   */
  export type ContentChapterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter, which ContentChapter to fetch.
     */
    where?: ContentChapterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContentChapters to fetch.
     */
    orderBy?: ContentChapterOrderByWithRelationInput | ContentChapterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContentChapters.
     */
    cursor?: ContentChapterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContentChapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContentChapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContentChapters.
     */
    distinct?: ContentChapterScalarFieldEnum | ContentChapterScalarFieldEnum[]
  }

  /**
   * ContentChapter findFirstOrThrow
   */
  export type ContentChapterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter, which ContentChapter to fetch.
     */
    where?: ContentChapterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContentChapters to fetch.
     */
    orderBy?: ContentChapterOrderByWithRelationInput | ContentChapterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ContentChapters.
     */
    cursor?: ContentChapterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContentChapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContentChapters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ContentChapters.
     */
    distinct?: ContentChapterScalarFieldEnum | ContentChapterScalarFieldEnum[]
  }

  /**
   * ContentChapter findMany
   */
  export type ContentChapterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter, which ContentChapters to fetch.
     */
    where?: ContentChapterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ContentChapters to fetch.
     */
    orderBy?: ContentChapterOrderByWithRelationInput | ContentChapterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ContentChapters.
     */
    cursor?: ContentChapterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ContentChapters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ContentChapters.
     */
    skip?: number
    distinct?: ContentChapterScalarFieldEnum | ContentChapterScalarFieldEnum[]
  }

  /**
   * ContentChapter create
   */
  export type ContentChapterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * The data needed to create a ContentChapter.
     */
    data: XOR<ContentChapterCreateInput, ContentChapterUncheckedCreateInput>
  }

  /**
   * ContentChapter createMany
   */
  export type ContentChapterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ContentChapters.
     */
    data: ContentChapterCreateManyInput | ContentChapterCreateManyInput[]
  }

  /**
   * ContentChapter createManyAndReturn
   */
  export type ContentChapterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ContentChapters.
     */
    data: ContentChapterCreateManyInput | ContentChapterCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ContentChapter update
   */
  export type ContentChapterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * The data needed to update a ContentChapter.
     */
    data: XOR<ContentChapterUpdateInput, ContentChapterUncheckedUpdateInput>
    /**
     * Choose, which ContentChapter to update.
     */
    where: ContentChapterWhereUniqueInput
  }

  /**
   * ContentChapter updateMany
   */
  export type ContentChapterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ContentChapters.
     */
    data: XOR<ContentChapterUpdateManyMutationInput, ContentChapterUncheckedUpdateManyInput>
    /**
     * Filter which ContentChapters to update
     */
    where?: ContentChapterWhereInput
  }

  /**
   * ContentChapter upsert
   */
  export type ContentChapterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * The filter to search for the ContentChapter to update in case it exists.
     */
    where: ContentChapterWhereUniqueInput
    /**
     * In case the ContentChapter found by the `where` argument doesn't exist, create a new ContentChapter with this data.
     */
    create: XOR<ContentChapterCreateInput, ContentChapterUncheckedCreateInput>
    /**
     * In case the ContentChapter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContentChapterUpdateInput, ContentChapterUncheckedUpdateInput>
  }

  /**
   * ContentChapter delete
   */
  export type ContentChapterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
    /**
     * Filter which ContentChapter to delete.
     */
    where: ContentChapterWhereUniqueInput
  }

  /**
   * ContentChapter deleteMany
   */
  export type ContentChapterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ContentChapters to delete
     */
    where?: ContentChapterWhereInput
  }

  /**
   * ContentChapter without action
   */
  export type ContentChapterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContentChapter
     */
    select?: ContentChapterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContentChapterInclude<ExtArgs> | null
  }


  /**
   * Model PlatformConfig
   */

  export type AggregatePlatformConfig = {
    _count: PlatformConfigCountAggregateOutputType | null
    _avg: PlatformConfigAvgAggregateOutputType | null
    _sum: PlatformConfigSumAggregateOutputType | null
    _min: PlatformConfigMinAggregateOutputType | null
    _max: PlatformConfigMaxAggregateOutputType | null
  }

  export type PlatformConfigAvgAggregateOutputType = {
    id: number | null
  }

  export type PlatformConfigSumAggregateOutputType = {
    id: number | null
  }

  export type PlatformConfigMinAggregateOutputType = {
    id: number | null
    key: string | null
    value: string | null
    type: string | null
    updatedAt: Date | null
  }

  export type PlatformConfigMaxAggregateOutputType = {
    id: number | null
    key: string | null
    value: string | null
    type: string | null
    updatedAt: Date | null
  }

  export type PlatformConfigCountAggregateOutputType = {
    id: number
    key: number
    value: number
    type: number
    updatedAt: number
    _all: number
  }


  export type PlatformConfigAvgAggregateInputType = {
    id?: true
  }

  export type PlatformConfigSumAggregateInputType = {
    id?: true
  }

  export type PlatformConfigMinAggregateInputType = {
    id?: true
    key?: true
    value?: true
    type?: true
    updatedAt?: true
  }

  export type PlatformConfigMaxAggregateInputType = {
    id?: true
    key?: true
    value?: true
    type?: true
    updatedAt?: true
  }

  export type PlatformConfigCountAggregateInputType = {
    id?: true
    key?: true
    value?: true
    type?: true
    updatedAt?: true
    _all?: true
  }

  export type PlatformConfigAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlatformConfig to aggregate.
     */
    where?: PlatformConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformConfigs to fetch.
     */
    orderBy?: PlatformConfigOrderByWithRelationInput | PlatformConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlatformConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PlatformConfigs
    **/
    _count?: true | PlatformConfigCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlatformConfigAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlatformConfigSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlatformConfigMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlatformConfigMaxAggregateInputType
  }

  export type GetPlatformConfigAggregateType<T extends PlatformConfigAggregateArgs> = {
        [P in keyof T & keyof AggregatePlatformConfig]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlatformConfig[P]>
      : GetScalarType<T[P], AggregatePlatformConfig[P]>
  }




  export type PlatformConfigGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlatformConfigWhereInput
    orderBy?: PlatformConfigOrderByWithAggregationInput | PlatformConfigOrderByWithAggregationInput[]
    by: PlatformConfigScalarFieldEnum[] | PlatformConfigScalarFieldEnum
    having?: PlatformConfigScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlatformConfigCountAggregateInputType | true
    _avg?: PlatformConfigAvgAggregateInputType
    _sum?: PlatformConfigSumAggregateInputType
    _min?: PlatformConfigMinAggregateInputType
    _max?: PlatformConfigMaxAggregateInputType
  }

  export type PlatformConfigGroupByOutputType = {
    id: number
    key: string
    value: string
    type: string
    updatedAt: Date
    _count: PlatformConfigCountAggregateOutputType | null
    _avg: PlatformConfigAvgAggregateOutputType | null
    _sum: PlatformConfigSumAggregateOutputType | null
    _min: PlatformConfigMinAggregateOutputType | null
    _max: PlatformConfigMaxAggregateOutputType | null
  }

  type GetPlatformConfigGroupByPayload<T extends PlatformConfigGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlatformConfigGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlatformConfigGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlatformConfigGroupByOutputType[P]>
            : GetScalarType<T[P], PlatformConfigGroupByOutputType[P]>
        }
      >
    >


  export type PlatformConfigSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
    type?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["platformConfig"]>

  export type PlatformConfigSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    key?: boolean
    value?: boolean
    type?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["platformConfig"]>

  export type PlatformConfigSelectScalar = {
    id?: boolean
    key?: boolean
    value?: boolean
    type?: boolean
    updatedAt?: boolean
  }


  export type $PlatformConfigPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PlatformConfig"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      key: string
      value: string
      type: string
      updatedAt: Date
    }, ExtArgs["result"]["platformConfig"]>
    composites: {}
  }

  type PlatformConfigGetPayload<S extends boolean | null | undefined | PlatformConfigDefaultArgs> = $Result.GetResult<Prisma.$PlatformConfigPayload, S>

  type PlatformConfigCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PlatformConfigFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PlatformConfigCountAggregateInputType | true
    }

  export interface PlatformConfigDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PlatformConfig'], meta: { name: 'PlatformConfig' } }
    /**
     * Find zero or one PlatformConfig that matches the filter.
     * @param {PlatformConfigFindUniqueArgs} args - Arguments to find a PlatformConfig
     * @example
     * // Get one PlatformConfig
     * const platformConfig = await prisma.platformConfig.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlatformConfigFindUniqueArgs>(args: SelectSubset<T, PlatformConfigFindUniqueArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PlatformConfig that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PlatformConfigFindUniqueOrThrowArgs} args - Arguments to find a PlatformConfig
     * @example
     * // Get one PlatformConfig
     * const platformConfig = await prisma.platformConfig.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlatformConfigFindUniqueOrThrowArgs>(args: SelectSubset<T, PlatformConfigFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PlatformConfig that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigFindFirstArgs} args - Arguments to find a PlatformConfig
     * @example
     * // Get one PlatformConfig
     * const platformConfig = await prisma.platformConfig.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlatformConfigFindFirstArgs>(args?: SelectSubset<T, PlatformConfigFindFirstArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PlatformConfig that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigFindFirstOrThrowArgs} args - Arguments to find a PlatformConfig
     * @example
     * // Get one PlatformConfig
     * const platformConfig = await prisma.platformConfig.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlatformConfigFindFirstOrThrowArgs>(args?: SelectSubset<T, PlatformConfigFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PlatformConfigs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlatformConfigs
     * const platformConfigs = await prisma.platformConfig.findMany()
     * 
     * // Get first 10 PlatformConfigs
     * const platformConfigs = await prisma.platformConfig.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const platformConfigWithIdOnly = await prisma.platformConfig.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlatformConfigFindManyArgs>(args?: SelectSubset<T, PlatformConfigFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PlatformConfig.
     * @param {PlatformConfigCreateArgs} args - Arguments to create a PlatformConfig.
     * @example
     * // Create one PlatformConfig
     * const PlatformConfig = await prisma.platformConfig.create({
     *   data: {
     *     // ... data to create a PlatformConfig
     *   }
     * })
     * 
     */
    create<T extends PlatformConfigCreateArgs>(args: SelectSubset<T, PlatformConfigCreateArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PlatformConfigs.
     * @param {PlatformConfigCreateManyArgs} args - Arguments to create many PlatformConfigs.
     * @example
     * // Create many PlatformConfigs
     * const platformConfig = await prisma.platformConfig.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlatformConfigCreateManyArgs>(args?: SelectSubset<T, PlatformConfigCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PlatformConfigs and returns the data saved in the database.
     * @param {PlatformConfigCreateManyAndReturnArgs} args - Arguments to create many PlatformConfigs.
     * @example
     * // Create many PlatformConfigs
     * const platformConfig = await prisma.platformConfig.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PlatformConfigs and only return the `id`
     * const platformConfigWithIdOnly = await prisma.platformConfig.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlatformConfigCreateManyAndReturnArgs>(args?: SelectSubset<T, PlatformConfigCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PlatformConfig.
     * @param {PlatformConfigDeleteArgs} args - Arguments to delete one PlatformConfig.
     * @example
     * // Delete one PlatformConfig
     * const PlatformConfig = await prisma.platformConfig.delete({
     *   where: {
     *     // ... filter to delete one PlatformConfig
     *   }
     * })
     * 
     */
    delete<T extends PlatformConfigDeleteArgs>(args: SelectSubset<T, PlatformConfigDeleteArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PlatformConfig.
     * @param {PlatformConfigUpdateArgs} args - Arguments to update one PlatformConfig.
     * @example
     * // Update one PlatformConfig
     * const platformConfig = await prisma.platformConfig.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlatformConfigUpdateArgs>(args: SelectSubset<T, PlatformConfigUpdateArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PlatformConfigs.
     * @param {PlatformConfigDeleteManyArgs} args - Arguments to filter PlatformConfigs to delete.
     * @example
     * // Delete a few PlatformConfigs
     * const { count } = await prisma.platformConfig.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlatformConfigDeleteManyArgs>(args?: SelectSubset<T, PlatformConfigDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlatformConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlatformConfigs
     * const platformConfig = await prisma.platformConfig.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlatformConfigUpdateManyArgs>(args: SelectSubset<T, PlatformConfigUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PlatformConfig.
     * @param {PlatformConfigUpsertArgs} args - Arguments to update or create a PlatformConfig.
     * @example
     * // Update or create a PlatformConfig
     * const platformConfig = await prisma.platformConfig.upsert({
     *   create: {
     *     // ... data to create a PlatformConfig
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlatformConfig we want to update
     *   }
     * })
     */
    upsert<T extends PlatformConfigUpsertArgs>(args: SelectSubset<T, PlatformConfigUpsertArgs<ExtArgs>>): Prisma__PlatformConfigClient<$Result.GetResult<Prisma.$PlatformConfigPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PlatformConfigs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigCountArgs} args - Arguments to filter PlatformConfigs to count.
     * @example
     * // Count the number of PlatformConfigs
     * const count = await prisma.platformConfig.count({
     *   where: {
     *     // ... the filter for the PlatformConfigs we want to count
     *   }
     * })
    **/
    count<T extends PlatformConfigCountArgs>(
      args?: Subset<T, PlatformConfigCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlatformConfigCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PlatformConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlatformConfigAggregateArgs>(args: Subset<T, PlatformConfigAggregateArgs>): Prisma.PrismaPromise<GetPlatformConfigAggregateType<T>>

    /**
     * Group by PlatformConfig.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlatformConfigGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlatformConfigGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlatformConfigGroupByArgs['orderBy'] }
        : { orderBy?: PlatformConfigGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlatformConfigGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlatformConfigGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PlatformConfig model
   */
  readonly fields: PlatformConfigFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PlatformConfig.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlatformConfigClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PlatformConfig model
   */ 
  interface PlatformConfigFieldRefs {
    readonly id: FieldRef<"PlatformConfig", 'Int'>
    readonly key: FieldRef<"PlatformConfig", 'String'>
    readonly value: FieldRef<"PlatformConfig", 'String'>
    readonly type: FieldRef<"PlatformConfig", 'String'>
    readonly updatedAt: FieldRef<"PlatformConfig", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PlatformConfig findUnique
   */
  export type PlatformConfigFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter, which PlatformConfig to fetch.
     */
    where: PlatformConfigWhereUniqueInput
  }

  /**
   * PlatformConfig findUniqueOrThrow
   */
  export type PlatformConfigFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter, which PlatformConfig to fetch.
     */
    where: PlatformConfigWhereUniqueInput
  }

  /**
   * PlatformConfig findFirst
   */
  export type PlatformConfigFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter, which PlatformConfig to fetch.
     */
    where?: PlatformConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformConfigs to fetch.
     */
    orderBy?: PlatformConfigOrderByWithRelationInput | PlatformConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlatformConfigs.
     */
    cursor?: PlatformConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlatformConfigs.
     */
    distinct?: PlatformConfigScalarFieldEnum | PlatformConfigScalarFieldEnum[]
  }

  /**
   * PlatformConfig findFirstOrThrow
   */
  export type PlatformConfigFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter, which PlatformConfig to fetch.
     */
    where?: PlatformConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformConfigs to fetch.
     */
    orderBy?: PlatformConfigOrderByWithRelationInput | PlatformConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlatformConfigs.
     */
    cursor?: PlatformConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformConfigs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlatformConfigs.
     */
    distinct?: PlatformConfigScalarFieldEnum | PlatformConfigScalarFieldEnum[]
  }

  /**
   * PlatformConfig findMany
   */
  export type PlatformConfigFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter, which PlatformConfigs to fetch.
     */
    where?: PlatformConfigWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlatformConfigs to fetch.
     */
    orderBy?: PlatformConfigOrderByWithRelationInput | PlatformConfigOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PlatformConfigs.
     */
    cursor?: PlatformConfigWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlatformConfigs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlatformConfigs.
     */
    skip?: number
    distinct?: PlatformConfigScalarFieldEnum | PlatformConfigScalarFieldEnum[]
  }

  /**
   * PlatformConfig create
   */
  export type PlatformConfigCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * The data needed to create a PlatformConfig.
     */
    data: XOR<PlatformConfigCreateInput, PlatformConfigUncheckedCreateInput>
  }

  /**
   * PlatformConfig createMany
   */
  export type PlatformConfigCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlatformConfigs.
     */
    data: PlatformConfigCreateManyInput | PlatformConfigCreateManyInput[]
  }

  /**
   * PlatformConfig createManyAndReturn
   */
  export type PlatformConfigCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PlatformConfigs.
     */
    data: PlatformConfigCreateManyInput | PlatformConfigCreateManyInput[]
  }

  /**
   * PlatformConfig update
   */
  export type PlatformConfigUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * The data needed to update a PlatformConfig.
     */
    data: XOR<PlatformConfigUpdateInput, PlatformConfigUncheckedUpdateInput>
    /**
     * Choose, which PlatformConfig to update.
     */
    where: PlatformConfigWhereUniqueInput
  }

  /**
   * PlatformConfig updateMany
   */
  export type PlatformConfigUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PlatformConfigs.
     */
    data: XOR<PlatformConfigUpdateManyMutationInput, PlatformConfigUncheckedUpdateManyInput>
    /**
     * Filter which PlatformConfigs to update
     */
    where?: PlatformConfigWhereInput
  }

  /**
   * PlatformConfig upsert
   */
  export type PlatformConfigUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * The filter to search for the PlatformConfig to update in case it exists.
     */
    where: PlatformConfigWhereUniqueInput
    /**
     * In case the PlatformConfig found by the `where` argument doesn't exist, create a new PlatformConfig with this data.
     */
    create: XOR<PlatformConfigCreateInput, PlatformConfigUncheckedCreateInput>
    /**
     * In case the PlatformConfig was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlatformConfigUpdateInput, PlatformConfigUncheckedUpdateInput>
  }

  /**
   * PlatformConfig delete
   */
  export type PlatformConfigDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
    /**
     * Filter which PlatformConfig to delete.
     */
    where: PlatformConfigWhereUniqueInput
  }

  /**
   * PlatformConfig deleteMany
   */
  export type PlatformConfigDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlatformConfigs to delete
     */
    where?: PlatformConfigWhereInput
  }

  /**
   * PlatformConfig without action
   */
  export type PlatformConfigDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlatformConfig
     */
    select?: PlatformConfigSelect<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CourseTypeScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    icon: 'icon',
    createdAt: 'createdAt'
  };

  export type CourseTypeScalarFieldEnum = (typeof CourseTypeScalarFieldEnum)[keyof typeof CourseTypeScalarFieldEnum]


  export const ContentScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    type: 'type',
    fileUrl: 'fileUrl',
    thumbnailUrl: 'thumbnailUrl',
    courseTypeId: 'courseTypeId',
    status: 'status',
    createdAt: 'createdAt'
  };

  export type ContentScalarFieldEnum = (typeof ContentScalarFieldEnum)[keyof typeof ContentScalarFieldEnum]


  export const ContentChapterScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    videoUrl: 'videoUrl',
    pdfUrl: 'pdfUrl',
    pptUrl: 'pptUrl',
    contentId: 'contentId',
    createdAt: 'createdAt'
  };

  export type ContentChapterScalarFieldEnum = (typeof ContentChapterScalarFieldEnum)[keyof typeof ContentChapterScalarFieldEnum]


  export const PlatformConfigScalarFieldEnum: {
    id: 'id',
    key: 'key',
    value: 'value',
    type: 'type',
    updatedAt: 'updatedAt'
  };

  export type PlatformConfigScalarFieldEnum = (typeof PlatformConfigScalarFieldEnum)[keyof typeof PlatformConfigScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type CourseTypeWhereInput = {
    AND?: CourseTypeWhereInput | CourseTypeWhereInput[]
    OR?: CourseTypeWhereInput[]
    NOT?: CourseTypeWhereInput | CourseTypeWhereInput[]
    id?: IntFilter<"CourseType"> | number
    name?: StringFilter<"CourseType"> | string
    description?: StringNullableFilter<"CourseType"> | string | null
    icon?: StringNullableFilter<"CourseType"> | string | null
    createdAt?: DateTimeFilter<"CourseType"> | Date | string
    contents?: ContentListRelationFilter
  }

  export type CourseTypeOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    icon?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    contents?: ContentOrderByRelationAggregateInput
  }

  export type CourseTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: CourseTypeWhereInput | CourseTypeWhereInput[]
    OR?: CourseTypeWhereInput[]
    NOT?: CourseTypeWhereInput | CourseTypeWhereInput[]
    description?: StringNullableFilter<"CourseType"> | string | null
    icon?: StringNullableFilter<"CourseType"> | string | null
    createdAt?: DateTimeFilter<"CourseType"> | Date | string
    contents?: ContentListRelationFilter
  }, "id" | "name">

  export type CourseTypeOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    icon?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CourseTypeCountOrderByAggregateInput
    _avg?: CourseTypeAvgOrderByAggregateInput
    _max?: CourseTypeMaxOrderByAggregateInput
    _min?: CourseTypeMinOrderByAggregateInput
    _sum?: CourseTypeSumOrderByAggregateInput
  }

  export type CourseTypeScalarWhereWithAggregatesInput = {
    AND?: CourseTypeScalarWhereWithAggregatesInput | CourseTypeScalarWhereWithAggregatesInput[]
    OR?: CourseTypeScalarWhereWithAggregatesInput[]
    NOT?: CourseTypeScalarWhereWithAggregatesInput | CourseTypeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CourseType"> | number
    name?: StringWithAggregatesFilter<"CourseType"> | string
    description?: StringNullableWithAggregatesFilter<"CourseType"> | string | null
    icon?: StringNullableWithAggregatesFilter<"CourseType"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CourseType"> | Date | string
  }

  export type ContentWhereInput = {
    AND?: ContentWhereInput | ContentWhereInput[]
    OR?: ContentWhereInput[]
    NOT?: ContentWhereInput | ContentWhereInput[]
    id?: IntFilter<"Content"> | number
    title?: StringFilter<"Content"> | string
    description?: StringNullableFilter<"Content"> | string | null
    type?: StringFilter<"Content"> | string
    fileUrl?: StringFilter<"Content"> | string
    thumbnailUrl?: StringNullableFilter<"Content"> | string | null
    courseTypeId?: IntFilter<"Content"> | number
    status?: StringFilter<"Content"> | string
    createdAt?: DateTimeFilter<"Content"> | Date | string
    courseType?: XOR<CourseTypeRelationFilter, CourseTypeWhereInput>
    chapters?: ContentChapterListRelationFilter
  }

  export type ContentOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    fileUrl?: SortOrder
    thumbnailUrl?: SortOrderInput | SortOrder
    courseTypeId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    courseType?: CourseTypeOrderByWithRelationInput
    chapters?: ContentChapterOrderByRelationAggregateInput
  }

  export type ContentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ContentWhereInput | ContentWhereInput[]
    OR?: ContentWhereInput[]
    NOT?: ContentWhereInput | ContentWhereInput[]
    title?: StringFilter<"Content"> | string
    description?: StringNullableFilter<"Content"> | string | null
    type?: StringFilter<"Content"> | string
    fileUrl?: StringFilter<"Content"> | string
    thumbnailUrl?: StringNullableFilter<"Content"> | string | null
    courseTypeId?: IntFilter<"Content"> | number
    status?: StringFilter<"Content"> | string
    createdAt?: DateTimeFilter<"Content"> | Date | string
    courseType?: XOR<CourseTypeRelationFilter, CourseTypeWhereInput>
    chapters?: ContentChapterListRelationFilter
  }, "id">

  export type ContentOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    fileUrl?: SortOrder
    thumbnailUrl?: SortOrderInput | SortOrder
    courseTypeId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    _count?: ContentCountOrderByAggregateInput
    _avg?: ContentAvgOrderByAggregateInput
    _max?: ContentMaxOrderByAggregateInput
    _min?: ContentMinOrderByAggregateInput
    _sum?: ContentSumOrderByAggregateInput
  }

  export type ContentScalarWhereWithAggregatesInput = {
    AND?: ContentScalarWhereWithAggregatesInput | ContentScalarWhereWithAggregatesInput[]
    OR?: ContentScalarWhereWithAggregatesInput[]
    NOT?: ContentScalarWhereWithAggregatesInput | ContentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Content"> | number
    title?: StringWithAggregatesFilter<"Content"> | string
    description?: StringNullableWithAggregatesFilter<"Content"> | string | null
    type?: StringWithAggregatesFilter<"Content"> | string
    fileUrl?: StringWithAggregatesFilter<"Content"> | string
    thumbnailUrl?: StringNullableWithAggregatesFilter<"Content"> | string | null
    courseTypeId?: IntWithAggregatesFilter<"Content"> | number
    status?: StringWithAggregatesFilter<"Content"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Content"> | Date | string
  }

  export type ContentChapterWhereInput = {
    AND?: ContentChapterWhereInput | ContentChapterWhereInput[]
    OR?: ContentChapterWhereInput[]
    NOT?: ContentChapterWhereInput | ContentChapterWhereInput[]
    id?: IntFilter<"ContentChapter"> | number
    title?: StringFilter<"ContentChapter"> | string
    description?: StringNullableFilter<"ContentChapter"> | string | null
    videoUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pdfUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pptUrl?: StringNullableFilter<"ContentChapter"> | string | null
    contentId?: IntFilter<"ContentChapter"> | number
    createdAt?: DateTimeFilter<"ContentChapter"> | Date | string
    content?: XOR<ContentRelationFilter, ContentWhereInput>
  }

  export type ContentChapterOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    videoUrl?: SortOrderInput | SortOrder
    pdfUrl?: SortOrderInput | SortOrder
    pptUrl?: SortOrderInput | SortOrder
    contentId?: SortOrder
    createdAt?: SortOrder
    content?: ContentOrderByWithRelationInput
  }

  export type ContentChapterWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: ContentChapterWhereInput | ContentChapterWhereInput[]
    OR?: ContentChapterWhereInput[]
    NOT?: ContentChapterWhereInput | ContentChapterWhereInput[]
    title?: StringFilter<"ContentChapter"> | string
    description?: StringNullableFilter<"ContentChapter"> | string | null
    videoUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pdfUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pptUrl?: StringNullableFilter<"ContentChapter"> | string | null
    contentId?: IntFilter<"ContentChapter"> | number
    createdAt?: DateTimeFilter<"ContentChapter"> | Date | string
    content?: XOR<ContentRelationFilter, ContentWhereInput>
  }, "id">

  export type ContentChapterOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    videoUrl?: SortOrderInput | SortOrder
    pdfUrl?: SortOrderInput | SortOrder
    pptUrl?: SortOrderInput | SortOrder
    contentId?: SortOrder
    createdAt?: SortOrder
    _count?: ContentChapterCountOrderByAggregateInput
    _avg?: ContentChapterAvgOrderByAggregateInput
    _max?: ContentChapterMaxOrderByAggregateInput
    _min?: ContentChapterMinOrderByAggregateInput
    _sum?: ContentChapterSumOrderByAggregateInput
  }

  export type ContentChapterScalarWhereWithAggregatesInput = {
    AND?: ContentChapterScalarWhereWithAggregatesInput | ContentChapterScalarWhereWithAggregatesInput[]
    OR?: ContentChapterScalarWhereWithAggregatesInput[]
    NOT?: ContentChapterScalarWhereWithAggregatesInput | ContentChapterScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"ContentChapter"> | number
    title?: StringWithAggregatesFilter<"ContentChapter"> | string
    description?: StringNullableWithAggregatesFilter<"ContentChapter"> | string | null
    videoUrl?: StringNullableWithAggregatesFilter<"ContentChapter"> | string | null
    pdfUrl?: StringNullableWithAggregatesFilter<"ContentChapter"> | string | null
    pptUrl?: StringNullableWithAggregatesFilter<"ContentChapter"> | string | null
    contentId?: IntWithAggregatesFilter<"ContentChapter"> | number
    createdAt?: DateTimeWithAggregatesFilter<"ContentChapter"> | Date | string
  }

  export type PlatformConfigWhereInput = {
    AND?: PlatformConfigWhereInput | PlatformConfigWhereInput[]
    OR?: PlatformConfigWhereInput[]
    NOT?: PlatformConfigWhereInput | PlatformConfigWhereInput[]
    id?: IntFilter<"PlatformConfig"> | number
    key?: StringFilter<"PlatformConfig"> | string
    value?: StringFilter<"PlatformConfig"> | string
    type?: StringFilter<"PlatformConfig"> | string
    updatedAt?: DateTimeFilter<"PlatformConfig"> | Date | string
  }

  export type PlatformConfigOrderByWithRelationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    type?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformConfigWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    key?: string
    AND?: PlatformConfigWhereInput | PlatformConfigWhereInput[]
    OR?: PlatformConfigWhereInput[]
    NOT?: PlatformConfigWhereInput | PlatformConfigWhereInput[]
    value?: StringFilter<"PlatformConfig"> | string
    type?: StringFilter<"PlatformConfig"> | string
    updatedAt?: DateTimeFilter<"PlatformConfig"> | Date | string
  }, "id" | "key">

  export type PlatformConfigOrderByWithAggregationInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    type?: SortOrder
    updatedAt?: SortOrder
    _count?: PlatformConfigCountOrderByAggregateInput
    _avg?: PlatformConfigAvgOrderByAggregateInput
    _max?: PlatformConfigMaxOrderByAggregateInput
    _min?: PlatformConfigMinOrderByAggregateInput
    _sum?: PlatformConfigSumOrderByAggregateInput
  }

  export type PlatformConfigScalarWhereWithAggregatesInput = {
    AND?: PlatformConfigScalarWhereWithAggregatesInput | PlatformConfigScalarWhereWithAggregatesInput[]
    OR?: PlatformConfigScalarWhereWithAggregatesInput[]
    NOT?: PlatformConfigScalarWhereWithAggregatesInput | PlatformConfigScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"PlatformConfig"> | number
    key?: StringWithAggregatesFilter<"PlatformConfig"> | string
    value?: StringWithAggregatesFilter<"PlatformConfig"> | string
    type?: StringWithAggregatesFilter<"PlatformConfig"> | string
    updatedAt?: DateTimeWithAggregatesFilter<"PlatformConfig"> | Date | string
  }

  export type CourseTypeCreateInput = {
    name: string
    description?: string | null
    icon?: string | null
    createdAt?: Date | string
    contents?: ContentCreateNestedManyWithoutCourseTypeInput
  }

  export type CourseTypeUncheckedCreateInput = {
    id?: number
    name: string
    description?: string | null
    icon?: string | null
    createdAt?: Date | string
    contents?: ContentUncheckedCreateNestedManyWithoutCourseTypeInput
  }

  export type CourseTypeUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contents?: ContentUpdateManyWithoutCourseTypeNestedInput
  }

  export type CourseTypeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contents?: ContentUncheckedUpdateManyWithoutCourseTypeNestedInput
  }

  export type CourseTypeCreateManyInput = {
    id?: number
    name: string
    description?: string | null
    icon?: string | null
    createdAt?: Date | string
  }

  export type CourseTypeUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CourseTypeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentCreateInput = {
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    status?: string
    createdAt?: Date | string
    courseType: CourseTypeCreateNestedOneWithoutContentsInput
    chapters?: ContentChapterCreateNestedManyWithoutContentInput
  }

  export type ContentUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    courseTypeId: number
    status?: string
    createdAt?: Date | string
    chapters?: ContentChapterUncheckedCreateNestedManyWithoutContentInput
  }

  export type ContentUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    courseType?: CourseTypeUpdateOneRequiredWithoutContentsNestedInput
    chapters?: ContentChapterUpdateManyWithoutContentNestedInput
  }

  export type ContentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    courseTypeId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chapters?: ContentChapterUncheckedUpdateManyWithoutContentNestedInput
  }

  export type ContentCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    courseTypeId: number
    status?: string
    createdAt?: Date | string
  }

  export type ContentUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    courseTypeId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterCreateInput = {
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    createdAt?: Date | string
    content: ContentCreateNestedOneWithoutChaptersInput
  }

  export type ContentChapterUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    contentId: number
    createdAt?: Date | string
  }

  export type ContentChapterUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    content?: ContentUpdateOneRequiredWithoutChaptersNestedInput
  }

  export type ContentChapterUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    contentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    contentId: number
    createdAt?: Date | string
  }

  export type ContentChapterUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    contentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformConfigCreateInput = {
    key: string
    value: string
    type?: string
    updatedAt?: Date | string
  }

  export type PlatformConfigUncheckedCreateInput = {
    id?: number
    key: string
    value: string
    type?: string
    updatedAt?: Date | string
  }

  export type PlatformConfigUpdateInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformConfigUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformConfigCreateManyInput = {
    id?: number
    key: string
    value: string
    type?: string
    updatedAt?: Date | string
  }

  export type PlatformConfigUpdateManyMutationInput = {
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlatformConfigUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    key?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ContentListRelationFilter = {
    every?: ContentWhereInput
    some?: ContentWhereInput
    none?: ContentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ContentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CourseTypeCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
  }

  export type CourseTypeAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CourseTypeMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
  }

  export type CourseTypeMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    icon?: SortOrder
    createdAt?: SortOrder
  }

  export type CourseTypeSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type CourseTypeRelationFilter = {
    is?: CourseTypeWhereInput
    isNot?: CourseTypeWhereInput
  }

  export type ContentChapterListRelationFilter = {
    every?: ContentChapterWhereInput
    some?: ContentChapterWhereInput
    none?: ContentChapterWhereInput
  }

  export type ContentChapterOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ContentCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    fileUrl?: SortOrder
    thumbnailUrl?: SortOrder
    courseTypeId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentAvgOrderByAggregateInput = {
    id?: SortOrder
    courseTypeId?: SortOrder
  }

  export type ContentMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    fileUrl?: SortOrder
    thumbnailUrl?: SortOrder
    courseTypeId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    type?: SortOrder
    fileUrl?: SortOrder
    thumbnailUrl?: SortOrder
    courseTypeId?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentSumOrderByAggregateInput = {
    id?: SortOrder
    courseTypeId?: SortOrder
  }

  export type ContentRelationFilter = {
    is?: ContentWhereInput
    isNot?: ContentWhereInput
  }

  export type ContentChapterCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    videoUrl?: SortOrder
    pdfUrl?: SortOrder
    pptUrl?: SortOrder
    contentId?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentChapterAvgOrderByAggregateInput = {
    id?: SortOrder
    contentId?: SortOrder
  }

  export type ContentChapterMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    videoUrl?: SortOrder
    pdfUrl?: SortOrder
    pptUrl?: SortOrder
    contentId?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentChapterMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    videoUrl?: SortOrder
    pdfUrl?: SortOrder
    pptUrl?: SortOrder
    contentId?: SortOrder
    createdAt?: SortOrder
  }

  export type ContentChapterSumOrderByAggregateInput = {
    id?: SortOrder
    contentId?: SortOrder
  }

  export type PlatformConfigCountOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    type?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformConfigAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PlatformConfigMaxOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    type?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformConfigMinOrderByAggregateInput = {
    id?: SortOrder
    key?: SortOrder
    value?: SortOrder
    type?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlatformConfigSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type ContentCreateNestedManyWithoutCourseTypeInput = {
    create?: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput> | ContentCreateWithoutCourseTypeInput[] | ContentUncheckedCreateWithoutCourseTypeInput[]
    connectOrCreate?: ContentCreateOrConnectWithoutCourseTypeInput | ContentCreateOrConnectWithoutCourseTypeInput[]
    createMany?: ContentCreateManyCourseTypeInputEnvelope
    connect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
  }

  export type ContentUncheckedCreateNestedManyWithoutCourseTypeInput = {
    create?: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput> | ContentCreateWithoutCourseTypeInput[] | ContentUncheckedCreateWithoutCourseTypeInput[]
    connectOrCreate?: ContentCreateOrConnectWithoutCourseTypeInput | ContentCreateOrConnectWithoutCourseTypeInput[]
    createMany?: ContentCreateManyCourseTypeInputEnvelope
    connect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ContentUpdateManyWithoutCourseTypeNestedInput = {
    create?: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput> | ContentCreateWithoutCourseTypeInput[] | ContentUncheckedCreateWithoutCourseTypeInput[]
    connectOrCreate?: ContentCreateOrConnectWithoutCourseTypeInput | ContentCreateOrConnectWithoutCourseTypeInput[]
    upsert?: ContentUpsertWithWhereUniqueWithoutCourseTypeInput | ContentUpsertWithWhereUniqueWithoutCourseTypeInput[]
    createMany?: ContentCreateManyCourseTypeInputEnvelope
    set?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    disconnect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    delete?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    connect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    update?: ContentUpdateWithWhereUniqueWithoutCourseTypeInput | ContentUpdateWithWhereUniqueWithoutCourseTypeInput[]
    updateMany?: ContentUpdateManyWithWhereWithoutCourseTypeInput | ContentUpdateManyWithWhereWithoutCourseTypeInput[]
    deleteMany?: ContentScalarWhereInput | ContentScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type ContentUncheckedUpdateManyWithoutCourseTypeNestedInput = {
    create?: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput> | ContentCreateWithoutCourseTypeInput[] | ContentUncheckedCreateWithoutCourseTypeInput[]
    connectOrCreate?: ContentCreateOrConnectWithoutCourseTypeInput | ContentCreateOrConnectWithoutCourseTypeInput[]
    upsert?: ContentUpsertWithWhereUniqueWithoutCourseTypeInput | ContentUpsertWithWhereUniqueWithoutCourseTypeInput[]
    createMany?: ContentCreateManyCourseTypeInputEnvelope
    set?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    disconnect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    delete?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    connect?: ContentWhereUniqueInput | ContentWhereUniqueInput[]
    update?: ContentUpdateWithWhereUniqueWithoutCourseTypeInput | ContentUpdateWithWhereUniqueWithoutCourseTypeInput[]
    updateMany?: ContentUpdateManyWithWhereWithoutCourseTypeInput | ContentUpdateManyWithWhereWithoutCourseTypeInput[]
    deleteMany?: ContentScalarWhereInput | ContentScalarWhereInput[]
  }

  export type CourseTypeCreateNestedOneWithoutContentsInput = {
    create?: XOR<CourseTypeCreateWithoutContentsInput, CourseTypeUncheckedCreateWithoutContentsInput>
    connectOrCreate?: CourseTypeCreateOrConnectWithoutContentsInput
    connect?: CourseTypeWhereUniqueInput
  }

  export type ContentChapterCreateNestedManyWithoutContentInput = {
    create?: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput> | ContentChapterCreateWithoutContentInput[] | ContentChapterUncheckedCreateWithoutContentInput[]
    connectOrCreate?: ContentChapterCreateOrConnectWithoutContentInput | ContentChapterCreateOrConnectWithoutContentInput[]
    createMany?: ContentChapterCreateManyContentInputEnvelope
    connect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
  }

  export type ContentChapterUncheckedCreateNestedManyWithoutContentInput = {
    create?: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput> | ContentChapterCreateWithoutContentInput[] | ContentChapterUncheckedCreateWithoutContentInput[]
    connectOrCreate?: ContentChapterCreateOrConnectWithoutContentInput | ContentChapterCreateOrConnectWithoutContentInput[]
    createMany?: ContentChapterCreateManyContentInputEnvelope
    connect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
  }

  export type CourseTypeUpdateOneRequiredWithoutContentsNestedInput = {
    create?: XOR<CourseTypeCreateWithoutContentsInput, CourseTypeUncheckedCreateWithoutContentsInput>
    connectOrCreate?: CourseTypeCreateOrConnectWithoutContentsInput
    upsert?: CourseTypeUpsertWithoutContentsInput
    connect?: CourseTypeWhereUniqueInput
    update?: XOR<XOR<CourseTypeUpdateToOneWithWhereWithoutContentsInput, CourseTypeUpdateWithoutContentsInput>, CourseTypeUncheckedUpdateWithoutContentsInput>
  }

  export type ContentChapterUpdateManyWithoutContentNestedInput = {
    create?: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput> | ContentChapterCreateWithoutContentInput[] | ContentChapterUncheckedCreateWithoutContentInput[]
    connectOrCreate?: ContentChapterCreateOrConnectWithoutContentInput | ContentChapterCreateOrConnectWithoutContentInput[]
    upsert?: ContentChapterUpsertWithWhereUniqueWithoutContentInput | ContentChapterUpsertWithWhereUniqueWithoutContentInput[]
    createMany?: ContentChapterCreateManyContentInputEnvelope
    set?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    disconnect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    delete?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    connect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    update?: ContentChapterUpdateWithWhereUniqueWithoutContentInput | ContentChapterUpdateWithWhereUniqueWithoutContentInput[]
    updateMany?: ContentChapterUpdateManyWithWhereWithoutContentInput | ContentChapterUpdateManyWithWhereWithoutContentInput[]
    deleteMany?: ContentChapterScalarWhereInput | ContentChapterScalarWhereInput[]
  }

  export type ContentChapterUncheckedUpdateManyWithoutContentNestedInput = {
    create?: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput> | ContentChapterCreateWithoutContentInput[] | ContentChapterUncheckedCreateWithoutContentInput[]
    connectOrCreate?: ContentChapterCreateOrConnectWithoutContentInput | ContentChapterCreateOrConnectWithoutContentInput[]
    upsert?: ContentChapterUpsertWithWhereUniqueWithoutContentInput | ContentChapterUpsertWithWhereUniqueWithoutContentInput[]
    createMany?: ContentChapterCreateManyContentInputEnvelope
    set?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    disconnect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    delete?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    connect?: ContentChapterWhereUniqueInput | ContentChapterWhereUniqueInput[]
    update?: ContentChapterUpdateWithWhereUniqueWithoutContentInput | ContentChapterUpdateWithWhereUniqueWithoutContentInput[]
    updateMany?: ContentChapterUpdateManyWithWhereWithoutContentInput | ContentChapterUpdateManyWithWhereWithoutContentInput[]
    deleteMany?: ContentChapterScalarWhereInput | ContentChapterScalarWhereInput[]
  }

  export type ContentCreateNestedOneWithoutChaptersInput = {
    create?: XOR<ContentCreateWithoutChaptersInput, ContentUncheckedCreateWithoutChaptersInput>
    connectOrCreate?: ContentCreateOrConnectWithoutChaptersInput
    connect?: ContentWhereUniqueInput
  }

  export type ContentUpdateOneRequiredWithoutChaptersNestedInput = {
    create?: XOR<ContentCreateWithoutChaptersInput, ContentUncheckedCreateWithoutChaptersInput>
    connectOrCreate?: ContentCreateOrConnectWithoutChaptersInput
    upsert?: ContentUpsertWithoutChaptersInput
    connect?: ContentWhereUniqueInput
    update?: XOR<XOR<ContentUpdateToOneWithWhereWithoutChaptersInput, ContentUpdateWithoutChaptersInput>, ContentUncheckedUpdateWithoutChaptersInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type ContentCreateWithoutCourseTypeInput = {
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    status?: string
    createdAt?: Date | string
    chapters?: ContentChapterCreateNestedManyWithoutContentInput
  }

  export type ContentUncheckedCreateWithoutCourseTypeInput = {
    id?: number
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    status?: string
    createdAt?: Date | string
    chapters?: ContentChapterUncheckedCreateNestedManyWithoutContentInput
  }

  export type ContentCreateOrConnectWithoutCourseTypeInput = {
    where: ContentWhereUniqueInput
    create: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput>
  }

  export type ContentCreateManyCourseTypeInputEnvelope = {
    data: ContentCreateManyCourseTypeInput | ContentCreateManyCourseTypeInput[]
  }

  export type ContentUpsertWithWhereUniqueWithoutCourseTypeInput = {
    where: ContentWhereUniqueInput
    update: XOR<ContentUpdateWithoutCourseTypeInput, ContentUncheckedUpdateWithoutCourseTypeInput>
    create: XOR<ContentCreateWithoutCourseTypeInput, ContentUncheckedCreateWithoutCourseTypeInput>
  }

  export type ContentUpdateWithWhereUniqueWithoutCourseTypeInput = {
    where: ContentWhereUniqueInput
    data: XOR<ContentUpdateWithoutCourseTypeInput, ContentUncheckedUpdateWithoutCourseTypeInput>
  }

  export type ContentUpdateManyWithWhereWithoutCourseTypeInput = {
    where: ContentScalarWhereInput
    data: XOR<ContentUpdateManyMutationInput, ContentUncheckedUpdateManyWithoutCourseTypeInput>
  }

  export type ContentScalarWhereInput = {
    AND?: ContentScalarWhereInput | ContentScalarWhereInput[]
    OR?: ContentScalarWhereInput[]
    NOT?: ContentScalarWhereInput | ContentScalarWhereInput[]
    id?: IntFilter<"Content"> | number
    title?: StringFilter<"Content"> | string
    description?: StringNullableFilter<"Content"> | string | null
    type?: StringFilter<"Content"> | string
    fileUrl?: StringFilter<"Content"> | string
    thumbnailUrl?: StringNullableFilter<"Content"> | string | null
    courseTypeId?: IntFilter<"Content"> | number
    status?: StringFilter<"Content"> | string
    createdAt?: DateTimeFilter<"Content"> | Date | string
  }

  export type CourseTypeCreateWithoutContentsInput = {
    name: string
    description?: string | null
    icon?: string | null
    createdAt?: Date | string
  }

  export type CourseTypeUncheckedCreateWithoutContentsInput = {
    id?: number
    name: string
    description?: string | null
    icon?: string | null
    createdAt?: Date | string
  }

  export type CourseTypeCreateOrConnectWithoutContentsInput = {
    where: CourseTypeWhereUniqueInput
    create: XOR<CourseTypeCreateWithoutContentsInput, CourseTypeUncheckedCreateWithoutContentsInput>
  }

  export type ContentChapterCreateWithoutContentInput = {
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    createdAt?: Date | string
  }

  export type ContentChapterUncheckedCreateWithoutContentInput = {
    id?: number
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    createdAt?: Date | string
  }

  export type ContentChapterCreateOrConnectWithoutContentInput = {
    where: ContentChapterWhereUniqueInput
    create: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput>
  }

  export type ContentChapterCreateManyContentInputEnvelope = {
    data: ContentChapterCreateManyContentInput | ContentChapterCreateManyContentInput[]
  }

  export type CourseTypeUpsertWithoutContentsInput = {
    update: XOR<CourseTypeUpdateWithoutContentsInput, CourseTypeUncheckedUpdateWithoutContentsInput>
    create: XOR<CourseTypeCreateWithoutContentsInput, CourseTypeUncheckedCreateWithoutContentsInput>
    where?: CourseTypeWhereInput
  }

  export type CourseTypeUpdateToOneWithWhereWithoutContentsInput = {
    where?: CourseTypeWhereInput
    data: XOR<CourseTypeUpdateWithoutContentsInput, CourseTypeUncheckedUpdateWithoutContentsInput>
  }

  export type CourseTypeUpdateWithoutContentsInput = {
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CourseTypeUncheckedUpdateWithoutContentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    icon?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterUpsertWithWhereUniqueWithoutContentInput = {
    where: ContentChapterWhereUniqueInput
    update: XOR<ContentChapterUpdateWithoutContentInput, ContentChapterUncheckedUpdateWithoutContentInput>
    create: XOR<ContentChapterCreateWithoutContentInput, ContentChapterUncheckedCreateWithoutContentInput>
  }

  export type ContentChapterUpdateWithWhereUniqueWithoutContentInput = {
    where: ContentChapterWhereUniqueInput
    data: XOR<ContentChapterUpdateWithoutContentInput, ContentChapterUncheckedUpdateWithoutContentInput>
  }

  export type ContentChapterUpdateManyWithWhereWithoutContentInput = {
    where: ContentChapterScalarWhereInput
    data: XOR<ContentChapterUpdateManyMutationInput, ContentChapterUncheckedUpdateManyWithoutContentInput>
  }

  export type ContentChapterScalarWhereInput = {
    AND?: ContentChapterScalarWhereInput | ContentChapterScalarWhereInput[]
    OR?: ContentChapterScalarWhereInput[]
    NOT?: ContentChapterScalarWhereInput | ContentChapterScalarWhereInput[]
    id?: IntFilter<"ContentChapter"> | number
    title?: StringFilter<"ContentChapter"> | string
    description?: StringNullableFilter<"ContentChapter"> | string | null
    videoUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pdfUrl?: StringNullableFilter<"ContentChapter"> | string | null
    pptUrl?: StringNullableFilter<"ContentChapter"> | string | null
    contentId?: IntFilter<"ContentChapter"> | number
    createdAt?: DateTimeFilter<"ContentChapter"> | Date | string
  }

  export type ContentCreateWithoutChaptersInput = {
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    status?: string
    createdAt?: Date | string
    courseType: CourseTypeCreateNestedOneWithoutContentsInput
  }

  export type ContentUncheckedCreateWithoutChaptersInput = {
    id?: number
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    courseTypeId: number
    status?: string
    createdAt?: Date | string
  }

  export type ContentCreateOrConnectWithoutChaptersInput = {
    where: ContentWhereUniqueInput
    create: XOR<ContentCreateWithoutChaptersInput, ContentUncheckedCreateWithoutChaptersInput>
  }

  export type ContentUpsertWithoutChaptersInput = {
    update: XOR<ContentUpdateWithoutChaptersInput, ContentUncheckedUpdateWithoutChaptersInput>
    create: XOR<ContentCreateWithoutChaptersInput, ContentUncheckedCreateWithoutChaptersInput>
    where?: ContentWhereInput
  }

  export type ContentUpdateToOneWithWhereWithoutChaptersInput = {
    where?: ContentWhereInput
    data: XOR<ContentUpdateWithoutChaptersInput, ContentUncheckedUpdateWithoutChaptersInput>
  }

  export type ContentUpdateWithoutChaptersInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    courseType?: CourseTypeUpdateOneRequiredWithoutContentsNestedInput
  }

  export type ContentUncheckedUpdateWithoutChaptersInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    courseTypeId?: IntFieldUpdateOperationsInput | number
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentCreateManyCourseTypeInput = {
    id?: number
    title: string
    description?: string | null
    type: string
    fileUrl: string
    thumbnailUrl?: string | null
    status?: string
    createdAt?: Date | string
  }

  export type ContentUpdateWithoutCourseTypeInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chapters?: ContentChapterUpdateManyWithoutContentNestedInput
  }

  export type ContentUncheckedUpdateWithoutCourseTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    chapters?: ContentChapterUncheckedUpdateManyWithoutContentNestedInput
  }

  export type ContentUncheckedUpdateManyWithoutCourseTypeInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: StringFieldUpdateOperationsInput | string
    fileUrl?: StringFieldUpdateOperationsInput | string
    thumbnailUrl?: NullableStringFieldUpdateOperationsInput | string | null
    status?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterCreateManyContentInput = {
    id?: number
    title: string
    description?: string | null
    videoUrl?: string | null
    pdfUrl?: string | null
    pptUrl?: string | null
    createdAt?: Date | string
  }

  export type ContentChapterUpdateWithoutContentInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterUncheckedUpdateWithoutContentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContentChapterUncheckedUpdateManyWithoutContentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    videoUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pdfUrl?: NullableStringFieldUpdateOperationsInput | string | null
    pptUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use CourseTypeCountOutputTypeDefaultArgs instead
     */
    export type CourseTypeCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CourseTypeCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ContentCountOutputTypeDefaultArgs instead
     */
    export type ContentCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ContentCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CourseTypeDefaultArgs instead
     */
    export type CourseTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CourseTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ContentDefaultArgs instead
     */
    export type ContentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ContentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ContentChapterDefaultArgs instead
     */
    export type ContentChapterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ContentChapterDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PlatformConfigDefaultArgs instead
     */
    export type PlatformConfigArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PlatformConfigDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}