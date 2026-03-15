import { AuthService } from '../auth.service';
import { prisma } from '../../../config/database';
import { testHelpers } from '../../../__tests__/setup';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../../../config/env';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        email: 'newuser@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe',
        phone: '05551234567'
      };

      const result = await authService.register(userData);

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe(userData.email);
      expect(result.user.password).not.toBe(userData.password); // Şifrelenmiş olmalı
      expect(result.token).toBeDefined();
      expect(result.refreshToken).toBeDefined();
    });

    it('should throw error if email already exists', async () => {
      await testHelpers.createTestUser({ email: 'existing@example.com' });

      const userData = {
        email: 'existing@example.com',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe'
      };

      await expect(authService.register(userData)).rejects.toThrow(
        'Bu email adresi zaten kayıtlı'
      );
    });

    it('should hash password before saving', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'PlainPassword123',
        firstName: 'John',
        lastName: 'Doe'
      };

      const result = await authService.register(userData);
      const user = await prisma.user.findUnique({ 
        where: { id: result.user.id } 
      });

      expect(user?.password).not.toBe(userData.password);
      const isMatch = await bcrypt.compare(userData.password, user!.password);
      expect(isMatch).toBe(true);
    });

    it('should validate email format', async () => {
      const userData = {
        email: 'invalid-email',
        password: 'Password123!',
        firstName: 'John',
        lastName: 'Doe'
      };

      await expect(authService.register(userData)).rejects.toThrow();
    });

    it('should validate password strength', async () => {
      const userData = {
        email: 'test@example.com',
        password: '123', // Weak password
        firstName: 'John',
        lastName: 'Doe'
      };

      await expect(authService.register(userData)).rejects.toThrow();
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      const hashedPassword = await bcrypt.hash('Password123!', 10);
      await testHelpers.createTestUser({
        email: 'login@example.com',
        password: hashedPassword
      });
    });

    it('should login user with correct credentials', async () => {
      const result = await authService.login({
        email: 'login@example.com',
        password: 'Password123!'
      });

      expect(result.user).toBeDefined();
      expect(result.user.email).toBe('login@example.com');
      expect(result.token).toBeDefined();
      expect(result.refreshToken).toBeDefined();
    });

    it('should throw error with incorrect password', async () => {
      await expect(
        authService.login({
          email: 'login@example.com',
          password: 'WrongPassword'
        })
      ).rejects.toThrow('Email veya şifre hatalı');
    });

    it('should throw error with non-existent email', async () => {
      await expect(
        authService.login({
          email: 'nonexistent@example.com',
          password: 'Password123!'
        })
      ).rejects.toThrow('Email veya şifre hatalı');
    });

    it('should throw error if user is not active', async () => {
      await prisma.user.update({
        where: { email: 'login@example.com' },
        data: { isActive: false }
      });

      await expect(
        authService.login({
          email: 'login@example.com',
          password: 'Password123!'
        })
      ).rejects.toThrow('Hesabınız deaktif edilmiş');
    });

    it('should generate valid JWT tokens', async () => {
      const result = await authService.login({
        email: 'login@example.com',
        password: 'Password123!'
      });

      const decoded = jwt.verify(result.token, config.JWT_SECRET) as any;
      expect(decoded.userId).toBe(result.user.id);
      expect(decoded.email).toBe(result.user.email);
    });
  });

  describe('refreshToken', () => {
    it('should generate new access token with valid refresh token', async () => {
      const user = await testHelpers.createTestUser();
      const refreshToken = jwt.sign(
        { userId: user.id, email: user.email, type: 'refresh' },
        config.JWT_REFRESH_SECRET,
        { expiresIn: config.JWT_REFRESH_EXPIRES_IN }
      );

      const result = await authService.refreshToken(refreshToken);

      expect(result.token).toBeDefined();
      expect(result.user.id).toBe(user.id);
    });

    it('should throw error with invalid refresh token', async () => {
      await expect(
        authService.refreshToken('invalid-token')
      ).rejects.toThrow('Geçersiz refresh token');
    });

    it('should throw error with expired refresh token', async () => {
      const user = await testHelpers.createTestUser();
      const expiredToken = jwt.sign(
        { userId: user.id, email: user.email, type: 'refresh' },
        config.JWT_REFRESH_SECRET,
        { expiresIn: '-1h' } // Expired 1 hour ago
      );

      await expect(
        authService.refreshToken(expiredToken)
      ).rejects.toThrow();
    });
  });

  describe('verifyEmail', () => {
    it('should verify user email with valid token', async () => {
      const user = await testHelpers.createTestUser({ emailVerified: false });
      const verificationToken = jwt.sign(
        { userId: user.id, type: 'email-verification' },
        config.JWT_SECRET,
        { expiresIn: '24h' }
      );

      await authService.verifyEmail(verificationToken);

      const updatedUser = await prisma.user.findUnique({ 
        where: { id: user.id } 
      });
      expect(updatedUser?.emailVerified).toBe(true);
    });

    it('should throw error with invalid verification token', async () => {
      await expect(
        authService.verifyEmail('invalid-token')
      ).rejects.toThrow();
    });
  });

  describe('forgotPassword', () => {
    it('should send password reset email for existing user', async () => {
      const user = await testHelpers.createTestUser();

      const result = await authService.forgotPassword(user.email);

      expect(result.message).toContain('Şifre sıfırlama bağlantısı gönderildi');
    });

    it('should not reveal if email does not exist (security)', async () => {
      const result = await authService.forgotPassword('nonexistent@example.com');

      expect(result.message).toContain('Şifre sıfırlama bağlantısı gönderildi');
    });
  });

  describe('resetPassword', () => {
    it('should reset password with valid token', async () => {
      const user = await testHelpers.createTestUser();
      const resetToken = jwt.sign(
        { userId: user.id, type: 'password-reset' },
        config.JWT_SECRET,
        { expiresIn: '1h' }
      );

      const newPassword = 'NewPassword123!';
      await authService.resetPassword(resetToken, newPassword);

      const updatedUser = await prisma.user.findUnique({ 
        where: { id: user.id } 
      });
      const isMatch = await bcrypt.compare(newPassword, updatedUser!.password);
      expect(isMatch).toBe(true);
    });

    it('should throw error with expired reset token', async () => {
      const user = await testHelpers.createTestUser();
      const expiredToken = jwt.sign(
        { userId: user.id, type: 'password-reset' },
        config.JWT_SECRET,
        { expiresIn: '-1h' }
      );

      await expect(
        authService.resetPassword(expiredToken, 'NewPassword123!')
      ).rejects.toThrow();
    });
  });
});

```typescript