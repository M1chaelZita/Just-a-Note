package cz.zitamichael.notes.dto

import java.time.LocalDateTime

data class NoteResponse(
    val id: Long,
    val title: String,
    val content: String,
    val createdAt: LocalDateTime,
    val updatedAt: LocalDateTime
)