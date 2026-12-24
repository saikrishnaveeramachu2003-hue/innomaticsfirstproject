package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

@Service
public class Employeeimplements implements Employeeservice {
	@Autowired
	private repo emprepo;

	@Autowired
	private Emailsender sender;

	@Override
	public Employee createemployee(Employee emp) {
		emp = emprepo.save(emp);

		sender.sentemail(emp.getEmail(), emp.getName());

		return emp;
	}

	@Override
	public Page<Employee> getall(Pageable pageable) {
		return emprepo.findAll(pageable);
	}

	@Override
	public String deleteemp(int id) {
		emprepo.deleteById(id);
		return "record Delete Successfully";
	}

	@Override
	public Employee getempbyid(int id) {
		return emprepo.findById(id).orElse(null);
	}

	public Employee updateemployee(int id, Employee employee) {
		Employee existing = emprepo.findById(id).orElseThrow(() -> new RuntimeException("Employee not found"));
		existing.setName(employee.getName());
		existing.setEmail(employee.getEmail());
		existing.setImage(employee.getImage());
		return emprepo.save(existing);
	}

	@Override
	public String login(Employee employee) {
		Employee existingemployee = emprepo.findByEmail(employee.getEmail());
		if (existingemployee != null && existingemployee.getPassword().equals(employee.getPassword())) {

			return "Login Successfully";
		}

		return "Invaild Email or Password";
	}

	public String sentmaillalluser(String subject, String message) {
		List<Employee> employee = emprepo.findAll();
		for (Employee employees : employee) {
			sender.sentmails(subject, message, employees.getEmail());
		}
		return "email sent succesfully";

	}

}
