// lib/studentAnswerService.js
import { supabase } from './supabase'; // pastikan import benar

export const studentAnswerService = {
  // Create new student answer
  async createAnswer(answerData) {
    try {
      const { data, error } = await supabase
        .from('auto_scoring')
        .insert([{
          nama: answerData.nama,
          jawaban: answerData.jawaban,
          image_urls: answerData.imageUrls, // Array of string (urls)
          score: answerData.score,
          submitted_at: answerData.submittedAt || new Date().toISOString(),
        }])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Create answer error:', error);
      return { data: null, error: error.message };
    }
  },

  async getAllAnswers() {
    try {
      const { data, error } = await supabase
        .from('auto_scoring')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Get all answers error:', error);
      return { data: null, error: error.message };
    }
  },

   async updateAnswer(id, updatedData) {
    try {
      const { data, error } = await supabase
        .from('auto_scoring')
        .update({
          nama: updatedData.nama,
          jawaban: updatedData.jawaban,
          image_urls: updatedData.imageUrls,
          score: updatedData.score,
          submitted_at: updatedData.submittedAt || new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      console.error('Update answer error:', error);
      return { data: null, error: error.message };
    }
  },

  async deleteAnswer(id) {
    try {
      const { error } = await supabase
        .from('auto_scoring')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { error: null };
    } catch (error) {
      console.error('Delete answer error:', error);
      return { error: error.message };
    }
  },
};
