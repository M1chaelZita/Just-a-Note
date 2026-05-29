package cz.zitamichael.notes.auth

data class LoginRequest(
    val email: String,
    val password: String
)