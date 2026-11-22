export interface TorrentFile {
  path: string
  size: number
  selected?: boolean
  modified?: string
  comment?: string
}

export interface TorrentInfo {
  name: string
  total_size: number
  piece_length: number
  piece_count: number
  info_hash: string
  files: TorrentFile[]
}
