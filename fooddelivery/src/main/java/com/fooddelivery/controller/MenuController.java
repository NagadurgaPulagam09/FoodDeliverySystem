package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Menu;
import com.fooddelivery.service.MenuService;

@RestController
@RequestMapping("/menu")
public class MenuController {

    @Autowired
    private MenuService menuService;

    @PostMapping("/add")
    public Menu addMenu(@RequestBody Menu menu) {
    	System.out.println("Item Name = " + menu.getItemName());
        System.out.println("Description = " + menu.getDescription());
        System.out.println("Price = " + menu.getPrice());
        System.out.println("Category = " + menu.getCategory());

        if(menu.getRestaurant()!=null){
            System.out.println("Restaurant Id = " + menu.getRestaurant().getRestaurantId());
        }else{
            System.out.println("Restaurant is NULL");
        }
        return menuService.saveMenu(menu);
    }

    @GetMapping("/all")
    public List<Menu> getAllMenus() {
        return menuService.getAllMenus();
    }

    @GetMapping("/{id}")
    public Menu getMenuById(@PathVariable Integer id) {
        return menuService.getMenuById(id);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteMenu(@PathVariable Integer id) {
        menuService.deleteMenu(id);
        return "Menu Deleted Successfully";
    }
}