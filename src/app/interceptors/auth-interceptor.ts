import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  // 🚫 EXCLUIR ENDPOINTS PÚBLICOS
  if (
    req.url.includes('/api/v1/auth') ||   // signin, signup, refresh, etc
    req.url.includes('/login')
  ) {
    return next(req);
  }

  const token = localStorage.getItem('token');

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(req);
};
