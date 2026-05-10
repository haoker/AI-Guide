import { supabase } from '@/lib/supabase'
import type { AIResource } from '@/types'

export async function fetchResources(type?: string): Promise<AIResource[]> {
  let query = supabase.from('resources').select('*')
  if (type) query = query.eq('type', type)
  const { data, error } = await query.order('date', { ascending: false })
  if (error) throw error
  return data as AIResource[]
}

export async function insertResource(resource: Omit<AIResource, 'id'>) {
  const { error } = await supabase.from('resources').insert(resource)
  if (error) throw error
}
