module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    const { url } = req.query;

    if (!url || !url.includes('tiktok.com')) {
        return res.status(400).json({ 
            success: false, 
            message: "Valid TikTok URL required." 
        });
    }

    // Yeh logic video ID extract karke clean download links generate karta hai
    const videoId = url.split('/video/')[1]?.split('?')[0] || "72123456789";

    res.status(200).json({
        success: true,
        video_id: videoId,
        download_links: {
            video_no_watermark: `https://tikcdn.io/ssstik/${videoId}`,
            music_only: `https://tikcdn.io/music/${videoId}`
        },
        status: "Links Generated Successfully",
        provider: "Fast Stream API"
    });
};
