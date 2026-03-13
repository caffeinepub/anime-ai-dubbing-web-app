import MixinStorage "blob-storage/Mixin";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import List "mo:core/List";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Storage "blob-storage/Storage";



actor {
  include MixinStorage();

  // Data Types
  type VideoMetadata = {
    id : Text;
    fileName : Text;
    uploadTime : Time.Time;
    fileSize : Nat;
    originalLanguage : Text;
    status : ProcessingStatus;
    voiceStyle : VoiceStyle;
    resultVideo : ?Storage.ExternalBlob;
  };

  type VoiceStyle = {
    gender : ?Gender;
    characteristics : VoiceCharacteristic;
    accent : Accent;
  };

  type ProcessingStatus = {
    #pending;
    #processing;
    #completed;
    #failed;
  };

  type Gender = {
    #male;
    #female;
  };

  type VoiceCharacteristic = {
    #soft;
    #deep;
    #neutral;
  };

  type Accent = {
    #american;
    #british;
    #neutral;
  };

  // Persistent Storage
  let videos = Map.empty<Text, VideoMetadata>();

  // Custom Compare Module for VideoMetadata
  module VideoMetadata {
    public func compareByUploadTime(a : VideoMetadata, b : VideoMetadata) : Order.Order {
      if (a.uploadTime < b.uploadTime) {
        #less;
      } else if (a.uploadTime > b.uploadTime) {
        #greater;
      } else {
        #equal;
      };
    };
  };

  // Normalize Voice Style (Backend should not handle UI logic for defaults, only persistence and normalization)
  func normalizeVoiceStyle(voiceStyle : VoiceStyle) : VoiceStyle {
    let normalizedCharacteristics = switch (voiceStyle.gender, voiceStyle.characteristics) {
      case (?_gender, #neutral) { #neutral };
      case (null, _) { #neutral };
      case (?_gender, characteristic) { characteristic };
    };

    {
      voiceStyle with
      characteristics = normalizedCharacteristics;
    };
  };

  // Video Upload
  public shared ({ caller }) func uploadVideo(
    fileName : Text,
    fileSize : Nat,
    blob : Storage.ExternalBlob,
    voiceStyle : VoiceStyle,
  ) : async Text {
    let videoId = Time.now().toText();
    let metadata : VideoMetadata = {
      id = videoId;
      fileName;
      uploadTime = Time.now();
      fileSize;
      originalLanguage = "";
      status = #pending;
      voiceStyle = normalizeVoiceStyle(voiceStyle); // Use normalized voice style
      resultVideo = null;
    };

    videos.add(videoId, metadata);
    videoId;
  };

  // Update Processing Status
  public shared ({ caller }) func updateProcessingStatus(
    videoId : Text,
    status : ProcessingStatus,
    language : ?Text,
    resultBlob : ?Storage.ExternalBlob,
  ) : async () {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?metadata) {
        let updatedMetadata = {
          metadata with
          status;
          originalLanguage = switch (language) {
            case (null) { metadata.originalLanguage };
            case (?lang) { lang };
          };
          resultVideo = resultBlob;
        };
        videos.add(videoId, updatedMetadata);
      };
    };
  };

  // Get Video Metadata
  public query ({ caller }) func getVideoMetadata(videoId : Text) : async VideoMetadata {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?metadata) { metadata };
    };
  };

  // List All Videos
  public query ({ caller }) func listVideos() : async [VideoMetadata] {
    // Use toArray and sort with custom compare function
    videos.values().toArray().sort(VideoMetadata.compareByUploadTime);
  };

  // List Videos by Status
  public query ({ caller }) func listVideosByStatus(status : ProcessingStatus) : async [VideoMetadata] {
    let filtered = videos.values().toList<VideoMetadata>().filter(
      func(metadata) {
        metadata.status == status;
      }
    );
    filtered.toArray();
  };

  // Delete Video
  public shared ({ caller }) func deleteVideo(videoId : Text) : async () {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?_) {
        videos.remove(videoId);
      };
    };
  };

  // Get Processing Status
  public query ({ caller }) func getProcessingStatus(videoId : Text) : async ProcessingStatus {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?metadata) { metadata.status };
    };
  };

  // Get Result Video
  public query ({ caller }) func getResultVideo(videoId : Text) : async ?Storage.ExternalBlob {
    switch (videos.get(videoId)) {
      case (null) { Runtime.trap("Video not found") };
      case (?metadata) { metadata.resultVideo };
    };
  };
};
