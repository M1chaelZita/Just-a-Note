package cz.zitamichael.notes.service

import cz.zitamichael.notes.dto.NoteRequest
import cz.zitamichael.notes.dto.NoteResponse
import cz.zitamichael.notes.model.Note
import cz.zitamichael.notes.model.User
import cz.zitamichael.notes.repository.NoteRepository
import org.springframework.stereotype.Service
import java.time.LocalDateTime

@Service
class NoteService(
    private val noteRepository: NoteRepository
) {

    fun getAllNotes(user: User): List<NoteResponse> {
        return noteRepository.findAllByUserOrderByUpdatedAtDesc(user)
            .map { it.toResponse() }
    }

    fun getNote(id: Long, user: User): NoteResponse {
        val note = noteRepository.findByIdAndUser(id, user)
            ?: throw NoSuchElementException("Note not found")

        return note.toResponse()
    }

    fun createNote(request: NoteRequest, user: User): NoteResponse {
        val note = Note(
            user = user,
            title = request.title,
            content = request.content
        )

        return noteRepository.save(note).toResponse()
    }

    fun updateNote(id: Long, request: NoteRequest, user: User): NoteResponse {
        val note = noteRepository.findByIdAndUser(id, user)
            ?: throw NoSuchElementException("Note not found")

        note.title = request.title
        note.content = request.content
        note.updatedAt = LocalDateTime.now()

        return noteRepository.save(note).toResponse()
    }

    fun deleteNote(id: Long, user: User) {
        val note = noteRepository.findByIdAndUser(id, user)
            ?: throw NoSuchElementException("Note not found")

        noteRepository.delete(note)
    }

    private fun Note.toResponse(): NoteResponse {
        return NoteResponse(
            id = id,
            title = title,
            content = content,
            createdAt = createdAt,
            updatedAt = updatedAt
        )
    }
}