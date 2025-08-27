import { HttpInterceptorFn, HttpErrorResponse } from "@angular/common/http";
import { inject } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, finalize, switchMap, throwError } from "rxjs";
import { AuthService } from "../../services/auth.service";
import { LoadingService } from "../../services/loading.service";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const loadingService = inject(LoadingService);
  const router = inject(Router);

  // Rotas que não precisam de autenticação
  const publicRoutes = ["/auth/login", "/auth/reset-password"];
  const isPublicRoute = publicRoutes.some((route) => req.url.includes(route));
  const isRefreshRoute = req.url.includes("/auth/refresh");

  // Função para limpar parâmetros undefined da URL
  function cleanUrlParams(url: string): string {
    try {
      const urlObj = new URL(url);
      const params = new URLSearchParams(urlObj.search);

      // Coleta parâmetros para remover
      const paramsToRemove: string[] = [];
      params.forEach((value, key) => {
        if (
          !value ||
          value === "undefined" ||
          value === "null" ||
          value === "" ||
          value.trim() === ""
        ) {
          paramsToRemove.push(key);
        }
      });

      paramsToRemove.forEach((key) => {
        params.delete(key);
      });

      urlObj.search = params.toString();
      return urlObj.toString();
    } catch {
      return url;
    }
  }

  const cleanUrl = cleanUrlParams(req.url);

  // Headers comuns
  const commonHeaders = { "X-Client-IP": window.location.hostname };
  let modifiedReq = req.clone({
    url: cleanUrl,
    setHeaders: commonHeaders,
    withCredentials: true,
  });

  if (!isPublicRoute && !isRefreshRoute) {
    const accessToken = authService.getAccessToken();
    if (accessToken) {
      modifiedReq = modifiedReq.clone({
        setHeaders: {
          ...commonHeaders,
          Authorization: `Bearer ${accessToken}`,
        },
      });
    } else {
    }
  } else if (isRefreshRoute) {
  }

  // Inicia loading
  loadingService.start();

  return next(modifiedReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Para erro 401 (não autorizado) ou erro de CORS (status 0)
      if ((error.status === 401 || error.status === 0) && !isPublicRoute) {
        // Se é erro na rota de refresh, logout direto
        if (isRefreshRoute) {
          redirectToLogin();
          return throwError(() => error);
        }

        // Tenta renovar o token
        const refreshToken = authService.getRefreshToken();
        if (refreshToken) {
          return authService.refreshToken().pipe(
            switchMap((response: any) => {
              // Salva os novos tokens
              authService.setTokens(
                response.data.accessToken,
                response.data.refreshToken
              );

              // Refaz a requisição com novo token
              const retryReq = modifiedReq.clone({
                setHeaders: {
                  ...commonHeaders,
                  Authorization: `Bearer ${response.data.accessToken}`,
                },
              });

              return next(retryReq);
            }),
            catchError((refreshError) => {
              redirectToLogin();
              return throwError(() => error);
            })
          );
        } else {
          redirectToLogin();
          return throwError(() => error);
        }
      }

      return throwError(() => error);
    }),
    finalize(() => {
      // Para loading sempre no final
      loadingService.stop();
    })
  );

  function redirectToLogin() {
    authService.clearTokens();
    authService.clearUserInfo();
    router.navigate(["/"], { replaceUrl: true });
  }
};
