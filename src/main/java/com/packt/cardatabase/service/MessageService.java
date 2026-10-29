package com.packt.cardatabase.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class MessageService {
    private final List<Message> messages = new ArrayList<>();

    public Message addMsg(String msg) {
        Message newMsg = new Message(msg);
        messages.add(newMsg);
        return newMsg;
    }
}
