import { Type } from "."

export enum Group {
  SINGLE,
  SITE,
  STYLE,
  _RESERVED_PREVIEW,
  GLOBAL,
  _RESERVED_OFFLINE,
  INDEX,
  _RESERVED_SSO,
  _RESERVED_LDAP,
  S3,
  FTP,
  TRAFFIC,
  _RESERVED_MEDIA,
  _RESERVED_TRANSCODE,
  RESPONSE,
}
export enum Flag {
  PUBLIC,
  PRIVATE,
  READONLY,
  DEPRECATED,
}

export interface SettingItem {
  key: string
  value: string
  type: Type
  help: string
  options?: string
  group: Group
  flag: Flag
}
