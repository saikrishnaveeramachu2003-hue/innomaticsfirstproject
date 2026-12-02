package com.example.demo;

import java.awt.print.Pageable;

import org.springframework.data.jpa.repository.JpaRepository;

public interface repo extends JpaRepository<Employee,Integer>{

	Employee findByEmail(String email);

	Employee findByPassword(String password);

	
	
	}
