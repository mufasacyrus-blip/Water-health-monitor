import type { QueryKey, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { AssistanceRequest, ContaminationMap, HealthStatus, OutbreakPrediction, SensorReading, WaterIncident, WaterSafetyOverview } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * Returns server health status
 * @summary Health check
 */
export declare const healthCheck: (options?: Parameters<typeof customFetch>[1]) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyOverviewUrl: () => string;
/**
 * Returns the current specialist's region summary and today's priority counts.
 * @summary Get specialist overview
 */
export declare const getWaterSafetyOverview: (options?: Parameters<typeof customFetch>[1]) => Promise<WaterSafetyOverview>;
export declare const getGetWaterSafetyOverviewQueryKey: () => readonly ["/api/water-safety/overview"];
export declare const getGetWaterSafetyOverviewQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyOverview>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyOverview>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyOverview>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyOverviewQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyOverview>>>;
export type GetWaterSafetyOverviewQueryError = ErrorType<unknown>;
/**
 * @summary Get specialist overview
 */
export declare function useGetWaterSafetyOverview<TData = Awaited<ReturnType<typeof getWaterSafetyOverview>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyOverview>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyNotificationsUrl: () => string;
/**
 * Returns assistance requests from households in the specialist's region.
 * @summary List assistance requests
 */
export declare const getWaterSafetyNotifications: (options?: Parameters<typeof customFetch>[1]) => Promise<AssistanceRequest[]>;
export declare const getGetWaterSafetyNotificationsQueryKey: () => readonly ["/api/water-safety/notifications"];
export declare const getGetWaterSafetyNotificationsQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyNotifications>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyNotifications>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyNotifications>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyNotificationsQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyNotifications>>>;
export type GetWaterSafetyNotificationsQueryError = ErrorType<unknown>;
/**
 * @summary List assistance requests
 */
export declare function useGetWaterSafetyNotifications<TData = Awaited<ReturnType<typeof getWaterSafetyNotifications>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyNotifications>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyIncidentsUrl: () => string;
/**
 * Returns recent water-quality findings in the specialist's region.
 * @summary List water quality incidents
 */
export declare const getWaterSafetyIncidents: (options?: Parameters<typeof customFetch>[1]) => Promise<WaterIncident[]>;
export declare const getGetWaterSafetyIncidentsQueryKey: () => readonly ["/api/water-safety/incidents"];
export declare const getGetWaterSafetyIncidentsQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyIncidents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyIncidents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyIncidents>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyIncidentsQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyIncidents>>>;
export type GetWaterSafetyIncidentsQueryError = ErrorType<unknown>;
/**
 * @summary List water quality incidents
 */
export declare function useGetWaterSafetyIncidents<TData = Awaited<ReturnType<typeof getWaterSafetyIncidents>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyIncidents>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyContaminationUrl: () => string;
/**
 * Returns contamination zones and geofenced spread alerts for the last month.
 * @summary Get contamination heat map
 */
export declare const getWaterSafetyContamination: (options?: Parameters<typeof customFetch>[1]) => Promise<ContaminationMap>;
export declare const getGetWaterSafetyContaminationQueryKey: () => readonly ["/api/water-safety/contamination"];
export declare const getGetWaterSafetyContaminationQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyContamination>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyContamination>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyContamination>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyContaminationQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyContamination>>>;
export type GetWaterSafetyContaminationQueryError = ErrorType<unknown>;
/**
 * @summary Get contamination heat map
 */
export declare function useGetWaterSafetyContamination<TData = Awaited<ReturnType<typeof getWaterSafetyContamination>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyContamination>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyReadingsUrl: () => string;
/**
 * Returns aggregated sensor readings from app users in the specialist's region.
 * @summary Get sensor fusion readings
 */
export declare const getWaterSafetyReadings: (options?: Parameters<typeof customFetch>[1]) => Promise<SensorReading[]>;
export declare const getGetWaterSafetyReadingsQueryKey: () => readonly ["/api/water-safety/readings"];
export declare const getGetWaterSafetyReadingsQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyReadings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyReadings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyReadings>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyReadingsQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyReadings>>>;
export type GetWaterSafetyReadingsQueryError = ErrorType<unknown>;
/**
 * @summary Get sensor fusion readings
 */
export declare function useGetWaterSafetyReadings<TData = Awaited<ReturnType<typeof getWaterSafetyReadings>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyReadings>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWaterSafetyPredictionUrl: () => string;
/**
 * Returns the forward-looking waterborne disease outbreak risk prediction.
 * @summary Get outbreak prediction
 */
export declare const getWaterSafetyPrediction: (options?: Parameters<typeof customFetch>[1]) => Promise<OutbreakPrediction>;
export declare const getGetWaterSafetyPredictionQueryKey: () => readonly ["/api/water-safety/prediction"];
export declare const getGetWaterSafetyPredictionQueryOptions: <TData = Awaited<ReturnType<typeof getWaterSafetyPrediction>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyPrediction>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyPrediction>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWaterSafetyPredictionQueryResult = NonNullable<Awaited<ReturnType<typeof getWaterSafetyPrediction>>>;
export type GetWaterSafetyPredictionQueryError = ErrorType<unknown>;
/**
 * @summary Get outbreak prediction
 */
export declare function useGetWaterSafetyPrediction<TData = Awaited<ReturnType<typeof getWaterSafetyPrediction>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWaterSafetyPrediction>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map