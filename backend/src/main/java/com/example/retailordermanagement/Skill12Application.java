package com.example.retailordermanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = { "com.skill12", "com.example.retailordermanagement" })
public class Skill12Application {

	public static void main(String[] args) {
		SpringApplication.run(Skill12Application.class, args);
	}

}
