package com.example.demo;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface Employeeservice {

	Employee createemployee(Employee emp);

	Page<Employee> getall(Pageable pageable);

	Employee updateemployee(int id, Employee employee);

	String deleteemp(int id);

	Employee getempbyid(int id);

	String login(Employee employee);

	String sentmaillalluser(String message, String subject);

}
