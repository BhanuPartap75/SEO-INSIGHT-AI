import { useEffect } from "react";
import api from "../api/axios";
import { useApp } from "../context/AppContext";

export default function useAxiosPrivate() {

    const {
        accessToken,
        refreshAccessToken,
        logout
    } = useApp();

    useEffect(() => {

        //---------------------------------
        // Request Interceptor
        //---------------------------------

        const requestIntercept =
            api.interceptors.request.use(

                (config) => {

                    if (
                        !config.headers.Authorization &&
                        accessToken
                    ) {

                        config.headers.Authorization =
                            `Bearer ${accessToken}`;

                    }

                    return config;

                },

                (error) => Promise.reject(error)
            );

        //---------------------------------
        // Response Interceptor
        //---------------------------------

        const responseIntercept =
            api.interceptors.response.use(

                response => response,

                async (error) => {

                    const prevRequest =
                        error.config;

                    if (

                        error.response?.status === 401 &&

                        !prevRequest.sent

                    ) {

                        prevRequest.sent = true;

                        const newAccessToken =
                            await refreshAccessToken();

                        if (!newAccessToken) {

                            await logout();

                            return Promise.reject(error);

                        }

                        prevRequest.headers.Authorization =
                            `Bearer ${newAccessToken}`;

                        return api(prevRequest);

                    }

                    return Promise.reject(error);

                }

            );

        return () => {

            api.interceptors.request.eject(
                requestIntercept
            );

            api.interceptors.response.eject(
                responseIntercept
            );

        };

    }, [accessToken]);

    return api;

}