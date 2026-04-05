package com.example.expensemanager.service;

import com.example.expensemanager.model.Expense;
import com.example.expensemanager.model.User;
import com.example.expensemanager.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ExpenseService {
    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public Expense create(Expense e) { return expenseRepository.save(e); }
    public Optional<Expense> findById(Long id) { return expenseRepository.findById(id); }
    public List<Expense> findByUser(User user) { return expenseRepository.findByUser(user); }
    public void delete(Long id) { expenseRepository.deleteById(id); }
    public Expense update(Expense e) { return expenseRepository.save(e); }
}
