
package com.example.demo;

import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class Emailsender {

    @Value("${resend.api.key}")
    private String apiKey;

    private final RestClient restClient = RestClient.create();

    @Async
    public void sentemail(String email, String name) {

        String subject = "Employee Registration Confirmation - " + name;

        String message = """
                <h2>Employee Registration Successful!</h2>
                <p>Dear %s,</p>
                <p>Your employee registration was successful.</p>
                <p>Regards,<br>Thank You</p>
                """.formatted(name);

        sendEmail(email, subject, message);
    }

    @Async
    public void sentmails(String subject, String message, String email) {

        sendEmail(email, subject, message);
    }

    private void sendEmail(String email, String subject, String html) {

        restClient.post()
                .uri("https://api.resend.com/emails")
                .header("Authorization", "Bearer " + apiKey)
                .body(Map.of(
                        "from", "onboarding@resend.dev",
                        "to", email,
                        "subject", subject,
                        "html", html
                ))
                .retrieve()
                .body(String.class);
    }
}
