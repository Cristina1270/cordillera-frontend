import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.models';

@Injectable({ providedIn: 'root' })
export class UserService {
  private currentUser$ = new BehaviorSubject<User | null>(null);

  getUser(): Observable<User | null> {
    return this.currentUser$.asObservable();
  }

  getUserSnapshot(): User | null {
    return this.currentUser$.getValue();
  }

  setUser(user: User): void {
    this.currentUser$.next(user);
  }

  clearUser(): void {
    this.currentUser$.next(null);
  }
}
