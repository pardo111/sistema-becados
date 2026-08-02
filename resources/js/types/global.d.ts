import { Config, RouteParam } from 'ziggy-js';

declare global {
    function route(
        name?: string,
        params?: RouteParam | RouteParam[] | any,
        absolute?: boolean,
        config?: Config
    ): string;
}