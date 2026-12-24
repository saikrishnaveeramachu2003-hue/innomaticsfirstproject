package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service

public class Emailsender {
	@Autowired
	private JavaMailSender sender;

	@Async
	public void sentemail(String email, String name) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(email);
		message.setSubject("Employee Registion Confirmation -" + name);
		message.setText("Employee Registion Successfully \n\n" + "Employee Details \n\n" + "Name" + name + "\n\n"
				+ "Regrads\n\n" + "Thank You");
		sender.send(message);
	}

	@Async
	public void sentmails(String subject, String message, String email) {
		SimpleMailMessage messages = new SimpleMailMessage();
		messages.setTo(email);
		messages.setSubject(subject);
		messages.setText(message);
		sender.send(messages);
	}
}
