import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { randomUUID } from 'crypto';

const ADJECTIVES = ['Swift', 'Calm', 'Bright', 'Bold', 'Quiet', 'Clever'];
const ANIMALS = ['Fox', 'Owl', 'Otter', 'Falcon', 'Panda', 'Wolf'];

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  // Guest login: no credentials needed. We mint a fresh anonymous user
  // and hand back a JWT that scopes all of that user's tasks.
  guestLogin() {
    const id = randomUUID();
    const name = `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${
      ANIMALS[Math.floor(Math.random() * ANIMALS.length)]
    }`;

    const token = this.jwtService.sign({ sub: id, name, guest: true });

    return {
      token,
      user: { id, name, guest: true },
    };
  }
}
