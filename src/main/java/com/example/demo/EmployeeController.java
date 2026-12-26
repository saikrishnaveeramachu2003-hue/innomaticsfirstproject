package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

@CrossOrigin(origins = "https://innomaticsfirstproject.onrender.com")
@RestController
@AllArgsConstructor
public class EmployeeController {

	@Autowired
	private Employeeservice service;

	@GetMapping("/allrecords")
	public Page<Employee> getemployee(@RequestParam(defaultValue = "0") int page,
			@RequestParam(defaultValue = "100") int size, @RequestParam(defaultValue = "name") String BY,
			@RequestParam(defaultValue = "Asc") String direction) {

		Sort sort = direction.equalsIgnoreCase("desc") ? Sort.by(BY).descending() : Sort.by(BY).ascending();
		Pageable pageable = PageRequest.of(page, size, sort);

		return service.getall(pageable);

	}

	@PostMapping("/createemp")
	public Employee createemployee(@RequestBody Employee employee) {
		employee = service.createemployee(employee);
		return employee;
	}

	@DeleteMapping("/{id}")
	public String deleteeemployee(@PathVariable int id) {
		return service.deleteemp(id);

	}

	@GetMapping("/{id}")
	public Employee getemployee(@PathVariable int id) {
		return service.getempbyid(id);
	}

	@PutMapping("/{id}")
	public Employee updateemployee(@PathVariable int id, @RequestBody Employee employee) {
		return service.updateemployee(id, employee);
	}

	@PostMapping("/login")
	public String login(@RequestBody Employee employee) {
		return service.login(employee);
	}

	@PostMapping("/sentall")
	public String Sentallmail(@RequestBody emailrequest request) {

		return service.sentmaillalluser(request.getMessage(), request.getSubject());

	}

}
