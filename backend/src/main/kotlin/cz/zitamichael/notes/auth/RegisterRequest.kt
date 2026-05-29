package cz.zitamichael.notes.auth

data class RegisterRequest(
    val email: String,
    val password: String
)