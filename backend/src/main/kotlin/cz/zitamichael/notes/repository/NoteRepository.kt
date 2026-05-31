package cz.zitamichael.notes.repository

import cz.zitamichael.notes.model.Note
import cz.zitamichael.notes.model.User
import org.springframework.data.jpa.repository.JpaRepository

interface NoteRepository : JpaRepository<Note, Long> {

    fun findAllByUserOrderByUpdatedAtDesc(user: User): List<Note>

    fun findByIdAndUser(id: Long, user: User): Note?
}