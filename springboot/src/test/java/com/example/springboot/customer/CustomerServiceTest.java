
package com.example.springboot.customer;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @InjectMocks
    private CustomerService customerService;


    // TEST 1: Get all customers
    @Test
    void testGetAllCustomers() {

        Customer c1 = new Customer();
        Customer c2 = new Customer();

        when(customerRepository.findAll())
                .thenReturn(Arrays.asList(c1, c2));

        List<Customer> result =
                customerService.getAllCustomers();

        assertEquals(2, result.size());
    }


    // TEST 2: Get empty customer list
    @Test
    void testGetEmptyCustomers() {

        when(customerRepository.findAll())
                .thenReturn(Collections.emptyList());

        List<Customer> result =
                customerService.getAllCustomers();

        assertTrue(result.isEmpty());
    }


    // TEST 3: Get customer by existing ID
    @Test
    void testGetCustomerById() {

        Customer customer = new Customer();

        when(customerRepository.findById(1))
                .thenReturn(Optional.of(customer));

        Customer result =
                customerService.getCustomerById(1);

        assertNotNull(result);
    }


    // TEST 4: Customer ID does not exist
    @Test
    void testCustomerNotFound() {

        when(customerRepository.findById(999))
                .thenReturn(Optional.empty());

        assertThrows(
                NoSuchElementException.class,
                () -> customerService.getCustomerById(999)
        );
    }


    // TEST 5: Create customer
    @Test
    void testCreateCustomer() {

        Customer customer = new Customer();

        customer.setUserId(101);
        customer.setFullName("Rahul Kumar");
        customer.setPhone("9876543210");
        customer.setAddress("Bangalore");

        when(customerRepository.save(customer))
                .thenReturn(customer);

        Customer result =
                customerService.createCustomer(customer);

        assertNotNull(result);
        assertEquals("Rahul Kumar", result.getFullName());

        verify(customerRepository).save(customer);
    }


    // TEST 6: Update customer
    @Test
    void testUpdateCustomer() {

        Customer existing = new Customer();
        Customer updated = new Customer();

        updated.setUserId(101);
        updated.setFullName("Rahul Kumar");
        updated.setPhone("9876543210");
        updated.setAddress("Bangalore");

        when(customerRepository.findById(1))
                .thenReturn(Optional.of(existing));

        when(customerRepository.save(existing))
                .thenReturn(existing);

        Customer result =
                customerService.updateCustomer(1, updated);

        assertEquals(101, result.getUserId());
        assertEquals("Rahul Kumar", result.getFullName());
        assertEquals("9876543210", result.getPhone());
        assertEquals("Bangalore", result.getAddress());

        verify(customerRepository).save(existing);
    }


    // TEST 7: Update customer who does not exist
    @Test
    void testUpdateMissingCustomer() {

        Customer updated = new Customer();

        when(customerRepository.findById(999))
                .thenReturn(Optional.empty());

        assertThrows(
                NoSuchElementException.class,
                () -> customerService.updateCustomer(999, updated)
        );

        verify(customerRepository, never()).save(any());
    }


    // TEST 8: Delete customer
    @Test
    void testDeleteCustomer() {

        Customer customer = new Customer();

        when(customerRepository.findById(1))
                .thenReturn(Optional.of(customer));

        customerService.deleteCustomer(1);

        verify(customerRepository).delete(customer);
    }

}

