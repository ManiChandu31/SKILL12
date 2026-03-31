package com.example.retailordermanagement;

import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@Configuration
@EnableJpaRepositories(basePackages = "com.skill12.repository")
public class JpaConfig {
}
