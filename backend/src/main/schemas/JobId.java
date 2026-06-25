package schemas;

import com.google.gson.annotations.SerializedName;

public class JobId {
    @SerializedName("jobId")
    private int jobId;

    public JobId() {}

    public int getJobId() {
        return jobId;
    }{}
}
