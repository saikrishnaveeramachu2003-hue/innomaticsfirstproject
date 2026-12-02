package com.example.demo;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GenerationType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Employee {
	@Id
	private int id;
	@Column(nullable=false)
	private String name;
	@Column(nullable=false)
	@Email(message="Enter vaild email")
	private String email;
	@Column(nullable=false)
	private String image;
	@Column(nullable=false)
	private String password;
	
}
