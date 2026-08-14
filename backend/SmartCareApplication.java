package com.smartcare;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan(basePackages = "com.smartcare")
public class SmartCareApplication {

    public static void main(String[] args) {
        SpringApplication.run(SmartCareApplication.class, args);
    }
}