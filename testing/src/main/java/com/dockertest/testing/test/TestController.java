package com.dockertest.testing.test;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/test")
public class TestController {

  @GetMapping
  public ResponseEntity<Map<String,Object>> testConnection(){
    Map<String,Object> response= new HashMap<>();
    response.put("message","Si ves este mensaje la conexion fue exitosa entre front y back");
    response.put("status","success");
    response.put("timestamp", new java.util.Date());
    return ResponseEntity.ok(response);
  }
}
