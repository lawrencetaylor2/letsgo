package com.example.auth;

/*
@Service
public class CustomUserDetailsService implements UserDetailsService {
    private final UserRepository userRepository;

    CustomUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String identifier) throws UsernameNotFoundException {

        UserEntity user = userRepository.findByEmail(identifier)
                .or(() -> userRepository.findByUsername(identifier))
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + identifier));


        String password = Optional.ofNullable(user.userPasswords())
                .map(UserPasswordEntity::password)
                .orElse("");  // empty string — Spring Security will reject this at comparison time
        // for OAuth2-only users who shouldn't be password-authenticating

        List<GrantedAuthority> authorities = user.authorities().stream()
                .map(a -> new SimpleGrantedAuthority(a.authority()))
                .collect(Collectors.toList());

        return new User(
                user.username(),
                password,
                user.enabled(),
                true, true, true,
                authorities
        );
    }

    public UserDetails updatePassword(UserDetails userDetails, String newEncodedPassword) {
        UUID userId = UUID.fromString(userDetails.getUsername()); // principal is now the UUID string

        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + userId));

        userRepository.save(user.withPassword(newEncodedPassword));

        return User.withUserDetails(userDetails)
                .password(newEncodedPassword)
                .build();

    }

    @Table("users")
    record UserEntity(
            @Id UUID id,
            String username,
            String email,
            String name,
            String avatarUrl,
            boolean enabled,
            @CreatedDate
            OffsetDateTime createdAt,
            @LastModifiedDate
            OffsetDateTime updatedAt,
            boolean usernameConfirmed,
            @MappedCollection(idColumn = "user_id")
            UserPasswordEntity userPasswords,

            @MappedCollection(idColumn = "user_id")
            Set<AuthorityEntity> authorities)

            // getters...

    {
        // Returns a new instance with the password replaced
        UserEntity withPassword(String newPassword) {
            return new UserEntity(id, username, email, name, avatarUrl, enabled,
                    createdAt, updatedAt, usernameConfirmed,
                    new UserPasswordEntity(id, newPassword), authorities);
        }
    }
}

@Table("user_passwords")
record UserPasswordEntity(

        UUID userId, String password) {
}

@Table("authorities")
record AuthorityEntity(@Id UUID userId, String authority) {
}

interface UserRepository extends CrudRepository<UserEntity, UUID> {
    Optional<UserEntity> findByUsername(String username);

    Optional<UserEntity> findByEmail(String email);
}
*/
