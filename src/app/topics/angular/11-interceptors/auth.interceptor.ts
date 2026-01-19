import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap, finalize } from 'rxjs/operators';

/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║  AUTH INTERCEPTOR EXAMPLE                                                    ║
 * ╠══════════════════════════════════════════════════════════════════════════════╣
 * ║                                                                              ║
 * ║  Demonstrates:                                                               ║
 * ║  1. Adding Authorization header to requests                                  ║
 * ║  2. Logging requests and responses                                           ║
 * ║  3. Global error handling                                                    ║
 * ║  4. Loading state management                                                 ║
 * ║                                                                              ║
 * ║  Register in module:                                                         ║
 * ║  providers: [                                                                ║
 * ║    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }    ║
 * ║  ]                                                                           ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 */

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    
    // 1. Log the request
    console.log('🚀 Request:', request.method, request.url);
    const startTime = Date.now();
    
    // 2. Clone and add auth header (request is immutable)
    const authToken = this.getAuthToken();
    const authRequest = request.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}`,
        'Content-Type': 'application/json'
      }
    });
    
    // 3. Pass to next handler and handle response
    return next.handle(authRequest).pipe(
      // Log successful responses
      tap(event => {
        console.log('✅ Response received');
      }),
      
      // Global error handling
      catchError((error: HttpErrorResponse) => {
        console.error('❌ Error:', error.status, error.message);
        
        // TODO: Handle specific error codes
        if (error.status === 401) {
          // Redirect to login, clear tokens
          console.log('Unauthorized - redirect to login');
        }
        
        if (error.status === 403) {
          console.log('Forbidden - insufficient permissions');
        }
        
        if (error.status === 500) {
          console.log('Server error - try again later');
        }
        
        return throwError(() => error);
      }),
      
      // Cleanup - runs regardless of success/error
      finalize(() => {
        const duration = Date.now() - startTime;
        console.log(`⏱️ Request completed in ${duration}ms`);
        // TODO: Hide loading spinner here
      })
    );
  }

  private getAuthToken(): string {
    // TODO: Get token from storage/service
    return localStorage.getItem('auth_token') || 'demo-token';
  }
}

