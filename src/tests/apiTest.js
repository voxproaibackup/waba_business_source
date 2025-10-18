import { WhatsAppAPI } from '../services/api/whatsappAPI';

/**
 * Comprehensive API Testing Suite
 * This script tests all API endpoints to ensure they work correctly
 */

class APITestSuite {
  constructor() {
    this.testResults = [];
    this.totalTests = 0;
    this.passedTests = 0;
    this.failedTests = 0;
  }

  // Helper method to log test results
  logTest(testName, passed, error = null) {
    this.totalTests++;
    if (passed) {
      this.passedTests++;
      console.log(`✅ ${testName} - PASSED`);
    } else {
      this.failedTests++;
      console.error(`❌ ${testName} - FAILED:`, error);
    }
    
    this.testResults.push({
      testName,
      passed,
      error: error?.message || null,
      timestamp: new Date().toISOString()
    });
  }

  // Test authentication endpoints
  async testAuthentication() {
    console.log('\n🔐 Testing Authentication Endpoints...');
    
    try {
      // Test login (should fail with demo credentials)
      await WhatsAppAPI.auth.login('demo@example.com', 'demo123');
      this.logTest('Auth Login', false, new Error('Expected authentication to fail with demo credentials'));
    } catch (error) {
      this.logTest('Auth Login Error Handling', true);
    }

    try {
      // Test password reset
      await WhatsAppAPI.auth.resetPassword('demo@example.com');
      this.logTest('Password Reset', true);
    } catch (error) {
      this.logTest('Password Reset', false, error);
    }
  }

  // Test message endpoints
  async testMessages() {
    console.log('\n💬 Testing Message Endpoints...');
    
    try {
      // Test getting message stats
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const today = new Date();
      
      await WhatsAppAPI.messages.getMessageStats(
        yesterday.toISOString().split('T')[0],
        today.toISOString().split('T')[0]
      );
      this.logTest('Get Message Stats', true);
    } catch (error) {
      this.logTest('Get Message Stats', false, error);
    }

    try {
      // Test getting message history
      await WhatsAppAPI.messages.getMessages(1, 10, 0);
      this.logTest('Get Message History', true);
    } catch (error) {
      this.logTest('Get Message History', false, error);
    }

    // Note: We don't test actual message sending to avoid spamming
    console.log('ℹ️  Skipping actual message sending tests to avoid spam');
  }

  // Test contact endpoints
  async testContacts() {
    console.log('\n👥 Testing Contact Endpoints...');
    
    try {
      // Test fetching contacts
      await WhatsAppAPI.contacts.getAll('', 'all', 10, 0);
      this.logTest('Fetch Contacts', true);
    } catch (error) {
      this.logTest('Fetch Contacts', false, error);
    }

    // Test contact creation with mock data (should fail without auth)
    try {
      const mockContact = {
        phone_number: '+1234567890',
        display_name: 'Test Contact',
        status: 'valid'
      };
      await WhatsAppAPI.contacts.create(mockContact);
      this.logTest('Create Contact', true);
    } catch (error) {
      if (error.response?.status === 401) {
        this.logTest('Create Contact Auth Check', true);
      } else {
        this.logTest('Create Contact', false, error);
      }
    }
  }

  // Test template endpoints
  async testTemplates() {
    console.log('\n📋 Testing Template Endpoints...');
    
    try {
      // Test fetching templates
      await WhatsAppAPI.templates.getAll();
      this.logTest('Fetch Templates', true);
    } catch (error) {
      this.logTest('Fetch Templates', false, error);
    }

    // Test template creation (should fail without auth)
    try {
      const mockTemplate = {
        name: 'test_template',
        category: 'MARKETING',
        language: 'en',
        components: []
      };
      await WhatsAppAPI.templates.create(mockTemplate);
      this.logTest('Create Template', true);
    } catch (error) {
      if (error.response?.status === 401) {
        this.logTest('Create Template Auth Check', true);
      } else {
        this.logTest('Create Template', false, error);
      }
    }
  }

  // Test broadcast endpoints
  async testBroadcasts() {
    console.log('\n📢 Testing Broadcast Endpoints...');
    
    try {
      // Test fetching broadcasts
      await WhatsAppAPI.broadcasts.getAll('all', 10, 0);
      this.logTest('Fetch Broadcasts', true);
    } catch (error) {
      this.logTest('Fetch Broadcasts', false, error);
    }
  }

  // Test quick replies endpoints
  async testQuickReplies() {
    console.log('\n⚡ Testing Quick Replies Endpoints...');
    
    try {
      // Test fetching quick replies
      await WhatsAppAPI.quickReplies.getAll();
      this.logTest('Fetch Quick Replies', true);
    } catch (error) {
      this.logTest('Fetch Quick Replies', false, error);
    }
  }

  // Test user management endpoints
  async testUsers() {
    console.log('\n👤 Testing User Management Endpoints...');
    
    try {
      // Test fetching users
      await WhatsAppAPI.users.getAll('all', 10, 0);
      this.logTest('Fetch Users', true);
    } catch (error) {
      this.logTest('Fetch Users', false, error);
    }

    try {
      // Test getting user profile
      await WhatsAppAPI.users.getProfile();
      this.logTest('Get User Profile', true);
    } catch (error) {
      this.logTest('Get User Profile', false, error);
    }
  }

  // Test analytics endpoints
  async testAnalytics() {
    console.log('\n📊 Testing Analytics Endpoints...');
    
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const today = new Date();
    
    try {
      // Test dashboard stats
      await WhatsAppAPI.analytics.getDashboardStats(
        yesterday.toISOString().split('T')[0],
        today.toISOString().split('T')[0]
      );
      this.logTest('Get Dashboard Stats', true);
    } catch (error) {
      this.logTest('Get Dashboard Stats', false, error);
    }

    try {
      // Test message analytics
      await WhatsAppAPI.analytics.getMessageAnalytics(
        yesterday.toISOString().split('T')[0],
        today.toISOString().split('T')[0],
        'day'
      );
      this.logTest('Get Message Analytics', true);
    } catch (error) {
      this.logTest('Get Message Analytics', false, error);
    }

    try {
      // Test contact analytics
      await WhatsAppAPI.analytics.getContactAnalytics(
        yesterday.toISOString().split('T')[0],
        today.toISOString().split('T')[0]
      );
      this.logTest('Get Contact Analytics', true);
    } catch (error) {
      this.logTest('Get Contact Analytics', false, error);
    }

    try {
      // Test template performance
      await WhatsAppAPI.analytics.getTemplatePerformance(
        yesterday.toISOString().split('T')[0],
        today.toISOString().split('T')[0]
      );
      this.logTest('Get Template Performance', true);
    } catch (error) {
      this.logTest('Get Template Performance', false, error);
    }
  }

  // Test webhook endpoints
  async testWebhooks() {
    console.log('\n🔗 Testing Webhook Endpoints...');
    
    try {
      // Test getting webhook config
      await WhatsAppAPI.webhooks.getConfig();
      this.logTest('Get Webhook Config', true);
    } catch (error) {
      this.logTest('Get Webhook Config', false, error);
    }

    try {
      // Test getting webhook events
      await WhatsAppAPI.webhooks.getEvents(10, 0);
      this.logTest('Get Webhook Events', true);
    } catch (error) {
      this.logTest('Get Webhook Events', false, error);
    }
  }

  // Test system logs endpoints
  async testSystemLogs() {
    console.log('\n📝 Testing System Logs Endpoints...');
    
    try {
      // Test fetching logs
      await WhatsAppAPI.logs.getAll('all', 'all', 10, 0);
      this.logTest('Fetch System Logs', true);
    } catch (error) {
      this.logTest('Fetch System Logs', false, error);
    }
  }

  // Test phone number endpoints
  async testPhoneNumbers() {
    console.log('\n📱 Testing Phone Number Endpoints...');
    
    try {
      // Test fetching phone numbers
      await WhatsAppAPI.phoneNumbers.getAll();
      this.logTest('Fetch Phone Numbers', true);
    } catch (error) {
      this.logTest('Fetch Phone Numbers', false, error);
    }
  }

  // Run all tests
  async runAllTests() {
    console.log('🚀 Starting Comprehensive API Test Suite...\n');
    
    const startTime = Date.now();
    
    try {
      // Run all test categories
      await this.testAuthentication();
      await this.testMessages();
      await this.testContacts();
      await this.testTemplates();
      await this.testBroadcasts();
      await this.testQuickReplies();
      await this.testUsers();
      await this.testAnalytics();
      await this.testWebhooks();
      await this.testSystemLogs();
      await this.testPhoneNumbers();
      
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;
      
      // Print summary
      console.log('\n' + '='.repeat(60));
      console.log('📋 TEST SUMMARY');
      console.log('='.repeat(60));
      console.log(`Total Tests: ${this.totalTests}`);
      console.log(`✅ Passed: ${this.passedTests}`);
      console.log(`❌ Failed: ${this.failedTests}`);
      console.log(`⏱️  Duration: ${duration}s`);
      console.log(`📈 Success Rate: ${((this.passedTests / this.totalTests) * 100).toFixed(1)}%`);
      
      // Show failed tests details
      if (this.failedTests > 0) {
        console.log('\n❌ FAILED TESTS:');
        this.testResults
          .filter(result => !result.passed)
          .forEach(result => {
            console.log(`- ${result.testName}: ${result.error}`);
          });
      }
      
      console.log('\n✅ API Test Suite Completed!');
      
      return {
        totalTests: this.totalTests,
        passedTests: this.passedTests,
        failedTests: this.failedTests,
        successRate: (this.passedTests / this.totalTests) * 100,
        duration,
        testResults: this.testResults
      };
      
    } catch (error) {
      console.error('❌ Fatal error during test execution:', error);
      return {
        error: error.message,
        testResults: this.testResults
      };
    }
  }

  // Test specific endpoint
  async testEndpoint(category, endpoint, params = {}) {
    console.log(`🧪 Testing ${category}.${endpoint}...`);
    
    try {
      const result = await WhatsAppAPI[category][endpoint](...Object.values(params));
      this.logTest(`${category}.${endpoint}`, true);
      return result;
    } catch (error) {
      this.logTest(`${category}.${endpoint}`, false, error);
      throw error;
    }
  }

  // Export test results
  exportResults() {
    const results = {
      timestamp: new Date().toISOString(),
      summary: {
        totalTests: this.totalTests,
        passedTests: this.passedTests,
        failedTests: this.failedTests,
        successRate: (this.passedTests / this.totalTests) * 100
      },
      testResults: this.testResults
    };
    
    console.log('📄 Test Results:', JSON.stringify(results, null, 2));
    return results;
  }
}

// Helper function to run tests from console
export const runAPITests = async () => {
  const testSuite = new APITestSuite();
  return await testSuite.runAllTests();
};

// Helper function to test specific endpoint
export const testSpecificEndpoint = async (category, endpoint, params = {}) => {
  const testSuite = new APITestSuite();
  return await testSuite.testEndpoint(category, endpoint, params);
};

// Export the test suite class
export { APITestSuite };

// Default export for convenience
export default APITestSuite;

// Usage examples:
/*
// Run all tests
import { runAPITests } from './tests/apiTest.js';
runAPITests().then(results => console.log('Test completed:', results));

// Test specific endpoint
import { testSpecificEndpoint } from './tests/apiTest.js';
testSpecificEndpoint('contacts', 'getAll', { search: '', status: 'all', limit: 10, offset: 0 });

// Use test suite manually
import APITestSuite from './tests/apiTest.js';
const testSuite = new APITestSuite();
testSuite.testContacts().then(() => testSuite.exportResults());
*/