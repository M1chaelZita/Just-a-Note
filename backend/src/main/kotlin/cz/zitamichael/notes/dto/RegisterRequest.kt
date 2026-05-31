package cz.zitamichael.notes.dto

data class RegisterRequest(
    val email: String,
    val password: String
)