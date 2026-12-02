package com.example.demo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
@RestController
@RequestMapping("/student")
public class studentcontroller {
	
	@Autowired
	private studentservice service;
	
	@PostMapping("/post")
	public student createstudent(@RequestBody student students) {
		return service.createstudent(students);
		
	}
	@GetMapping("/getall")
	public List<student>getallstudents(){
		return service.getrecords();
		
	}
	@PutMapping("/{id}")
	public student updatestudent(@PathVariable int id,@RequestBody student students) {
		
		return service.updatestudent(id, students);
		
	}
	@DeleteMapping("/{id}")
	public String deletestudent(@PathVariable int id) {
		return service.deletestudent(id);
		
	}
	@GetMapping("/{id}")
	public student getbyid(@PathVariable int id,@RequestBody student student ) {
		
		return service.getbyid(id, student);
		
	}
	
	

}

