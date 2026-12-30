package com.tourbuddy.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // ------------------------------------------------------------------
    // Chain 1 (highest precedence): Swagger / OpenAPI documentation.
    // Uses its own credentials (SWAGGER_USERNAME / SWAGGER_PASSWORD env vars).
    // These credentials are ONLY valid for documentation endpoints.
    // ------------------------------------------------------------------
    @Bean
    @Order(1)
    public SecurityFilterChain swaggerSecurityFilterChain(
            HttpSecurity http,
            @Value("${swagger.username}") String swaggerUsername,
            @Value("${swagger.password}") String swaggerPassword) throws Exception {

        return http
                .securityMatcher(
                        "/api-docs",
                        "/api-docs/**",
                        "/swagger-ui.html",
                        "/swagger-ui/**",
                        "/v3/api-docs",
                        "/v3/api-docs/**",
                        "/v3/api-docs.yaml",
                        "/webjars/**")
                // Read-only documentation endpoints — CSRF not applicable here
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session ->
                        session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth.anyRequest().authenticated())
                .httpBasic(Customizer.withDefaults())
                .userDetailsService(swaggerUserDetailsService(swaggerUsername, swaggerPassword))
                .build();
    }

    // ------------------------------------------------------------------
    // Chain 2: Application REST APIs.
    // Business endpoints are denied until JWT auth is implemented.
    // Actuator health stays public for monitoring.
    // ------------------------------------------------------------------
    @Bean
    @Order(2)
    public SecurityFilterChain apiSecurityFilterChain(HttpSecurity http) throws Exception {
        return http
                .securityMatcher("/**")
                // CSRF stays enabled — required once state-changing endpoints exist
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/actuator/health").permitAll()
                        .anyRequest().denyAll())
                .httpBasic(Customizer.withDefaults())
                .build();
    }

    // Swagger-only user store — BCrypt-encoded password at startup.
    // This bean is intentionally NOT the application's UserDetailsService,
    // so swagger credentials cannot authenticate against business APIs.
    private UserDetailsService swaggerUserDetailsService(String username, String password) {
        return new InMemoryUserDetailsManager(
                User.withUsername(username)
                        .password(passwordEncoder().encode(password))
                        .roles("SWAGGER")
                        .build());
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
