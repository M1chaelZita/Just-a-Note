package cz.zitamichael.notes.service

import cz.zitamichael.notes.config.JwtService
import cz.zitamichael.notes.dto.AuthResponse
import cz.zitamichael.notes.dto.LoginRequest
import cz.zitamichael.notes.dto.RegisterRequest
import cz.zitamichael.notes.model.User
import cz.zitamichael.notes.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtService: JwtService
) {

    fun register(request: RegisterRequest): AuthResponse {
        if (userRepository.existsByEmail(request.email)) {
            throw IllegalArgumentException("Email is already registered")
        }

        val user = User(
            email = request.email,
            passwordHash = passwordEncoder.encode(request.password)
        )

        val savedUser = userRepository.save(user)

        return AuthResponse(
            token = jwtService.generateToken(savedUser)
        )
    }

    fun login(request: LoginRequest): AuthResponse {
        val user = userRepository.findByEmail(request.email)
            ?: throw IllegalArgumentException("Invalid email or password")

        if (!passwordEncoder.matches(request.password, user.passwordHash)) {
            throw IllegalArgumentException("Invalid email or password")
        }

        return AuthResponse(
            token = jwtService.generateToken(user)
        )
    }
}