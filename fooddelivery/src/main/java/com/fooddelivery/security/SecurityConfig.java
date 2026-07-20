package com.fooddelivery.security;

import java.util.Arrays;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.fooddelivery.jwt.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;

    @Autowired(required = false)
    private AuthenticationProvider authenticationProvider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .cors(cors -> {})
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session ->
                    session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth

                    // Public APIs
                    .requestMatchers("/auth/login", "/customer/add").permitAll()
                    

                    // ADMIN APIs
                    .requestMatchers("/restaurant/add").hasAuthority("ADMIN")
                    .requestMatchers("/restaurant/delete/**").hasAuthority("ADMIN")
                    .requestMatchers("/restaurant/toggle-status/**").hasAuthority("ADMIN")
                    .requestMatchers("/restaurant/active").authenticated()
                    .requestMatchers("/restaurant/active").hasAnyAuthority("CUSTOMER", "ADMIN")
                    

                    // CUSTOMER APIs
                    .requestMatchers("/food/**").authenticated()
                    .requestMatchers("/cart/**").hasAuthority("CUSTOMER")
                    .requestMatchers("/restaurant/update/**").hasAuthority("ADMIN")
                    .requestMatchers("/order/all").hasAuthority("ADMIN")

                    .requestMatchers("/order/customer/**").hasAuthority("CUSTOMER")

                    .requestMatchers("/order/add").hasAuthority("CUSTOMER")
                    .requestMatchers("/review/**").hasAuthority("CUSTOMER")
                    .requestMatchers("/dashboard").hasAuthority("ADMIN")
                    .requestMatchers("/order/place/**").hasAuthority("CUSTOMER")
                    .requestMatchers("/order/status/**").hasAuthority("ADMIN")
                    .requestMatchers("/review/all").hasAuthority("ADMIN")
                    .requestMatchers("/review/delete/**").hasAuthority("ADMIN")
                    .requestMatchers("/customer/update/**").hasAuthority("CUSTOMER")
                    .requestMatchers("/customer/*").authenticated()
                    .requestMatchers("/order/cancel/**").hasAuthority("CUSTOMER")
                    
                    
                    

                    // All other APIs
                    .anyRequest().authenticated()
                    
            );

        if (authenticationProvider != null) {
            http.authenticationProvider(authenticationProvider);
        }

        http.addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
                Arrays.asList("http://localhost:5173"));

        configuration.setAllowedMethods(
                Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        configuration.setAllowedHeaders(
                Arrays.asList("*"));

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}



