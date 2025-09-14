export interface ImageAsset {
    name?: string;
    id?: string;
    projectId?: string;
    fileData?: File;
    path?: string | ArrayBuffer;
}
export interface AssetResponse {
    createdAt?: string;
    id?: number;
    projectId?: number;
    name?: string;
    path?: string;
}