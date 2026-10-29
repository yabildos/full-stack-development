package com.packt.cardatabase;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;
import org.springframework.boot.test.context.SpringBootTest;

import com.packt.cardatabase.service.Message;
import com.packt.cardatabase.service.MessageService;

@SpringBootTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.ANY)
class MessageServiceTest {
    @Test
    void testAddMessage() {
        MessageService messageService = new MessageService();
        String msg = "Hello world";

        Message newMsg = messageService.addMsg(msg);

        assertEquals(msg, newMsg.getMessage());
    }
}
