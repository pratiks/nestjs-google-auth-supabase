import { IsString } from 'class-validator';

export class OAuthExchangeDto {
  @IsString()
  access_token: string;
}


