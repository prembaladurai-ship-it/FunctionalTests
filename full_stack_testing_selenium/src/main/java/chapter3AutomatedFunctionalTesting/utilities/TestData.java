package chapter3AutomatedFunctionalTesting.utilities;

public class TestData {
    // Login credentials - loaded from environment variables for security
    // Set these environment variables before running tests:
    // - TEST_EMAIL (default: test@test12.com)
    // - TEST_PASSWORD (default: 1234)
    // - INVALID_TEST_EMAIL (default: test@testtt.com)
    // - INVALID_TEST_PASSWORD (default: 123)
    
    public static final String EMAIL_TEST = getEnvOrDefault("TEST_EMAIL", "test@test12.com");
    public static final String PASSWORD_TEST = getEnvOrDefault("TEST_PASSWORD", "1234");
    public static final String INVALID_EMAIL_TEST = getEnvOrDefault("INVALID_TEST_EMAIL", "test@testtt.com");
    public static final String INVALID_PASSWORD_TEST = getEnvOrDefault("INVALID_TEST_PASSWORD", "123");
    
    /**
     * Helper method to get environment variable or return default value
     * @param envVar Environment variable name
     * @param defaultValue Default value if environment variable is not set
     * @return Environment variable value or default
     */
    private static String getEnvOrDefault(String envVar, String defaultValue) {
        String value = System.getenv(envVar);
        if (value == null || value.trim().isEmpty()) {
            System.out.println("WARNING: Environment variable '" + envVar + "' not set. Using default value.");
            return defaultValue;
        }
        return value;
    }
}
