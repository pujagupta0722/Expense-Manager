package com.example.expensemanager.controller;

import com.example.expensemanager.model.Expense;
import com.example.expensemanager.model.User;
import com.example.expensemanager.repository.UserRepository;
import com.example.expensemanager.service.ExpenseService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {
    private final ExpenseService expenseService;
    private final UserRepository userRepository;

    public ExpenseController(ExpenseService expenseService, UserRepository userRepository) {
        this.expenseService = expenseService;
        this.userRepository = userRepository;
    }

    @GetMapping
    public ResponseEntity<List<Expense>> list(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).orElseThrow();
        return ResponseEntity.ok(expenseService.findByUser(user));
    }

    @PostMapping
    public ResponseEntity<Expense> create(@RequestBody Expense expense, Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).orElseThrow();
        expense.setUser(user);
        Expense saved = expenseService.create(expense);
        return ResponseEntity.created(URI.create("/api/expenses/" + saved.getId())).body(saved);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expense> get(@PathVariable Long id, Authentication authentication) {
        Optional<Expense> e = expenseService.findById(id);
        return e.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expense> update(@PathVariable Long id, @RequestBody Expense expense, Authentication authentication) {
        Optional<Expense> existing = expenseService.findById(id);
        if (existing.isEmpty()) return ResponseEntity.notFound().build();
        Expense e = existing.get();
        e.setTitle(expense.getTitle());
        e.setAmount(expense.getAmount());
        e.setCategory(expense.getCategory());
        e.setDate(expense.getDate());
        e.setNotes(expense.getNotes());
        Expense saved = expenseService.update(e);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication authentication) {
        expenseService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
