// lib/supabase.js
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://ztxuemfkctluybbmkrzi.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0eHVlbWZrY3RsdXliYm1rcnppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI0Mjg3NTcsImV4cCI6MjA2ODAwNDc1N30.mbcGEjWNxVFqnyffUKvoUAR_NHE7BgQptIXW1eUmx54"

export const supabase = createClient(supabaseUrl, supabaseKey)

// User service functions
export const userService = {
  // Create new user (Sign Up)
  async createUser(userData) {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{
          full_name: userData.fullName,
          email: userData.email,
          username: userData.username,
          password: userData.password, // In production, hash this!
          created_at: new Date().toISOString()
        }])
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Create user error:', error)
      return { data: null, error: error.message }
    }
  },

  // Get user by email or username (Login)
  async getUserByLogin(identifier, password) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .or(`email.eq.${identifier},username.eq.${identifier}`)
        .eq('password', password)
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Get user error:', error)
      return { data: null, error: 'Invalid credentials' }
    }
  },

  // Check if email already exists
  async checkEmailExists(email) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return { exists: !!data, error: null }
    } catch (error) {
      console.error('Check email error:', error)
      return { exists: false, error: error.message }
    }
  },

  // Check if username already exists
  async checkUsernameExists(username) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .eq('username', username)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return { exists: !!data, error: null }
    } catch (error) {
      console.error('Check username error:', error)
      return { exists: false, error: error.message }
    }
  },

  // Get user by ID
  async getUserById(id) {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Get user by ID error:', error)
      return { data: null, error: error.message }
    }
  },

  // Update user
  async updateUser(id, updates) {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Update user error:', error)
      return { data: null, error: error.message }
    }
  },

  // Delete user
  async deleteUser(id) {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', id)

      if (error) throw error
      return { error: null }
    } catch (error) {
      console.error('Delete user error:', error)
      return { error: error.message }
    }
  },

  // Get all users (for admin)
  async getAllUsers() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id, full_name, email, username, created_at')
        .order('created_at', { ascending: false })

      if (error) throw error
      return { data, error: null }
    } catch (error) {
      console.error('Get all users error:', error)
      return { data: null, error: error.message }
    }
  }
}