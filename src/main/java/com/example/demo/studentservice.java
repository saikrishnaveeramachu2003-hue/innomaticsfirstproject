package com.example.demo;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.springframework.stereotype.Service;

@Service

public class studentservice {
	
	List<student>students=new ArrayList<>(
			Arrays.asList( new student(1,"sai","sai@gmail.com",1234567),
					new student(2,"krishna","krishna@gmail.com",987654)
					
					)
			);
	
	public List<student> getrecords(){
		return students;
		
	}
	public student createstudent(student student) {
		students.add(student);
		return student;
		
	}
	public student updatestudent(int id,student stu) {
		for(student st:students) {
			
			if(st.getId()==id) {
				st.setName(stu.getName());
				st.setEmail(stu.getEmail());
				st.setContactnumber(stu.getContactnumber());
				return st;
			}
			
		}
		
	throw  new RuntimeException("student not found this"+id);
		
	}
	
	public String deletestudent(int id) {
		students.remove(id);
		return "Student Delete Succesfully";
	}
	
	public student getbyid(int id,student stu ) {
		for(student sts:students) {
			if(sts.getId()==id) {
				return sts;
			}
	}
	throw new RuntimeException ("student not found by this "+id);

	}
}

