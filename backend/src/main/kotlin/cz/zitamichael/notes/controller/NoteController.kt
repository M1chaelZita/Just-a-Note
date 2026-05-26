package cz.zitamichael.notes.controller

import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController

@RestController
@RequestMapping("/api/notes")
class NoteController {

    @GetMapping("/test")
    fun test(): Map<String, String> {
        return mapOf("status" to "NoteController ok")
    }
}