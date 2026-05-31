package cz.zitamichael.notes.controller

import cz.zitamichael.notes.dto.NoteRequest
import cz.zitamichael.notes.dto.NoteResponse
import cz.zitamichael.notes.model.User
import cz.zitamichael.notes.service.NoteService
import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.core.annotation.AuthenticationPrincipal
import org.springframework.web.bind.annotation.*

@RestController
@RequestMapping("/api/notes")
class NoteController(
    private val noteService: NoteService
) {

    @GetMapping
    fun getAllNotes(
        @AuthenticationPrincipal user: User
    ): List<NoteResponse> {
        return noteService.getAllNotes(user)
    }

    @GetMapping("/{id}")
    fun getNote(
        @PathVariable id: Long,
        @AuthenticationPrincipal user: User
    ): NoteResponse {
        return noteService.getNote(id, user)
    }

    @PostMapping
    fun createNote(
        @RequestBody request: NoteRequest,
        @AuthenticationPrincipal user: User
    ): ResponseEntity<NoteResponse> {
        val response = noteService.createNote(request, user)
        return ResponseEntity.status(HttpStatus.CREATED).body(response)
    }

    @PutMapping("/{id}")
    fun updateNote(
        @PathVariable id: Long,
        @RequestBody request: NoteRequest,
        @AuthenticationPrincipal user: User
    ): NoteResponse {
        return noteService.updateNote(id, request, user)
    }

    @DeleteMapping("/{id}")
    fun deleteNote(
        @PathVariable id: Long,
        @AuthenticationPrincipal user: User
    ): ResponseEntity<Void> {
        noteService.deleteNote(id, user)
        return ResponseEntity.noContent().build()
    }
}