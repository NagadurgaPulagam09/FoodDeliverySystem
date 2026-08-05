package com.fooddelivery.repository;



import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Menu;

public interface MenuRepository extends JpaRepository<Menu, Integer> {

}
