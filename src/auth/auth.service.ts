import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(email: string, password: string) {
    const existing = await this.userRepository.findOneBy({ email });
    if (existing) throw new ConflictException('Użytkownik już istnieje');

    const hashed = await bcrypt.hash(password, 10);
    const user = this.userRepository.create({ email, password: hashed });
    await this.userRepository.save(user);
    return { message: 'Konto utworzone' };
  }

  async login(email: string, password: string) {
    const user = await this.userRepository.findOneBy({ email });
    if (!user) throw new UnauthorizedException('Nieprawidłowe dane');

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new UnauthorizedException('Nieprawidłowe dane');

    const token = this.jwtService.sign({ sub: user.id, email: user.email });
    return { token };
  }
}
