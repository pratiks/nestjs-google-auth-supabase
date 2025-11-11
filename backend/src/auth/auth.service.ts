import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SupabaseService } from '../supabase/supabase.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private supabaseService: SupabaseService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const supabase = this.supabaseService.getClient();
    const { email, password } = registerDto;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    if (data.user && data.session && data.user.email) {
      const token = this.generateToken(data.user.id, data.user.email);
      return {
        user: {
          id: data.user.id,
          email: data.user.email,
          created_at: data.user.created_at,
          provider: data.user.app_metadata?.provider ?? 'email',
        },
        access_token: token,
      };
    }

    return {
      user: data.user ? {
        id: data.user.id,
        email: data.user.email || '',
        created_at: data.user.created_at,
        provider: data.user.app_metadata?.provider ?? 'email',
      } : null,
      message: 'Please check your email to verify your account',
    };
  }

  async login(loginDto: LoginDto) {
    const supabase = this.supabaseService.getClient();
    const { email, password } = loginDto;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new UnauthorizedException(error.message);
    }

    if (!data.user || !data.session || !data.user.email) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = this.generateToken(data.user.id, data.user.email);

    return {
      user: {
        id: data.user.id,
        email: data.user.email,
        created_at: data.user.created_at,
        provider: data.user.app_metadata?.provider ?? 'email',
      },
      access_token: token,
    };
  }

  async exchangeOAuthToken(accessToken: string) {
    const supabase = this.supabaseService.getClient();
    const { data, error } = await supabase.auth.getUser(accessToken);

    if (error || !data.user) {
      throw new UnauthorizedException(error?.message ?? 'Invalid access token');
    }

    const email =
      data.user.email ||
      (data.user.user_metadata && data.user.user_metadata.email);

    if (!email) {
      throw new UnauthorizedException(
        'OAuth user does not have an email associated',
      );
    }

    const token = this.generateToken(data.user.id, email);

    return {
      user: {
        id: data.user.id,
        email,
        created_at: data.user.created_at,
        provider: data.user.app_metadata?.provider ?? 'google',
      },
      access_token: token,
    };
  }

  async validateUser(userId: string) {
    const supabase = this.supabaseService.getAdminClient();
    const { data, error } = await supabase.auth.admin.getUserById(userId);

    if (error || !data.user) {
      throw new UnauthorizedException('User not found');
    }

    return {
      id: data.user.id,
      email: data.user.email,
      created_at: data.user.created_at,
      provider: data.user.app_metadata?.provider ?? 'email',
    };
  }

  private generateToken(userId: string, email: string): string {
    const payload = { sub: userId, email };
    return this.jwtService.sign(payload);
  }
}

